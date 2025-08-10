
const express = require('express');
const router = express.Router();
var admin = require("firebase-admin");
const { getAuth } = require("firebase-admin/auth");
const {
  getFirestore,
  query,
  getDocs,
  collection,
  where,
  addDoc,
  doc,
  getDoc,
  updateDoc,
} = require("firebase/firestore");

// INIT FIREBASE DB
const { initializeApp } = require("firebase/app");

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APPID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);


// INIT FIREBASE ADMIN
// use the service account
var serviceAccount = require("../../_firebase-admin-sdk/custmers-data-center-firebase-adminsdk-yitz0-6bf926f12f");

// initilize the firebase admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();


// MIDDLEWARE: Admin Authorization
function adminAuth(req, res, next) {
  var token = req.header('authorization');

  // check for token
  if (!token) { return res.status(401).json({ message: "No token, authorization denied" }); }

  // if it is a bearer token just remove the word bearer
  if (token.split(' ')[0] === 'Bearer') {
    token = token.split(' ')[1];
  }

  getAuth()
    .verifyIdToken(token)
    .then((claims) => {
      if (claims.admin === true) {
        // Allow access to requested admin resource.
        next();
      } else {
        res.status(401).json({ message: 'Not allowed' });
      }
    })
    .catch((error) => {
      res.status(400).json({ message: 'Token is not valid', error });
    });
}





// list all user
router.get("/list", (req, res) => { // req: client request (data sent by client), res: response used to send data to client of API (React Admin)

  // List batch of users, 1000 at a time.
  getAuth()
    .listUsers(1000)
    .then((listUsersResult) => {
      // send back the list of users to the client of the API (React Admin)
      res.json({ success: true, payload: listUsersResult.users });
    })
    .catch((error) => {
      res.json({ success: false, message: 'An error occurred.', error: error });
      console.log('Error listing users:', error);
    });
});

// list all user - simplified
// req: client request (data sent by client), res: response used to send data to client of API (React Admin)
router.get("/list-simplified", adminAuth, (req, res) => {

  // List batch of users, 1000 at a time.
  getAuth()
    .listUsers(1000)
    .then(async (listUsersResult) => {
      // simplify the user list
      let simplifiedUserList = [];
      for (const item of listUsersResult.users) {

        // get user extra data from firestore
        let firestoreData = await this.getUserInfoFromFirabse(item.uid);

        simplifiedUserList.push(
          {
            id: item.uid,
            status: item.disabled ? 'disabled' : 'active',
            name: firestoreData ? firestoreData.displayName : item.displayName,
            isVerified: item.emailVerified,
            email: firestoreData ? firestoreData.email : item.email,
            role: firestoreData ? firestoreData.role : 'N/A',
            company: 'NA',
            avatarUrl: item.photoURL
          }
        )
      }
      // send back the list of users to the client of the API (React Admin)
      res.status(200).json(simplifiedUserList);
    })
    .catch((error) => {
      res.status(500);
      res.json({ success: false, message: 'An error occurred.', error: error });
      console.log('Error listing users:', error);
    });
});

// get user by using uid
router.get('/get-user-by-uid/:uid', async (req, res) => { // req: client request (data sent by client), res: response used to send data to client of API (React Admin)
  const uid = req.params.uid; // get the user id from the url param
  getAuth()
    .getUser(uid)
    .then(async (userRecord) => {
      // fetch user data from firebase users collection
      let firestoreData = await this.getUserInfoFromFirabse(uid);
      res.status(200).json({ ...userRecord, profile: firestoreData });
    })
    .catch((error) => {
      res.status(500).json({ success: false, message: 'An error occurred.', error: error });
      console.log('Error fetching user data:', error);
    });
});

// get user additional info from firebase
module.exports.getUserInfoFromFirabse = async (uid) => {
  try {
    const userRef = db.collection("users").doc(uid);
    const response = await userRef.get();
    return response.data();
  } catch (error) {
    console.log('Error fetching addional user data:', error);
    return {};
  }
}

router.get('/read/:id', async (req, res) => {
  try {
    const userRef = db.collection("users").doc(req.params.id);
    const response = await userRef.get();
    res.send(response.data());
  } catch (error) {
    res.send(error);
  }
});

router.delete('/delete-user/:uid', (req, res) => { // req: client request (data sent by client), res: response used to send data to client of API (React Admin)
  const uid = req.params.uid; // get the user id from the url param
  // delete a user using firebase
  getAuth()
    .deleteUser(uid)
    .then(() => {
      // send a deletion success message to the API clien (React Admin)
      res.status(200).json({ message: 'User successfully deleted' });
    })
    .catch((error) => {
      // in case of error occurred: return an error message + the firebase error message
      res.status(500).json({ message: 'An error occurred.', error: error });
      console.log('Error deleting user:', error);
    });
});

// create user API endpoint
router.post('/create-user', (req, res) => { // req: client request (data sent by client), res: response used to send data to client of API (React Admin)

  // get the user data from client request
  var userData = req.body;
  // extract auth data and profile data
  var authUser = userData.authUser;
  var userProfile = userData.userProfile;

  getAuth()
    .createUser(authUser)
    .then(async (userRecord) => {
      // add an entry to firestore users list
      await db.collection("users").doc(userRecord.uid).set(userProfile);
      // return the newly add user
      res.status(200).json(userRecord); // return a success=true and the newly added user
    })
    .catch((error) => {
      res.status(500).json({ message: "An error occurred.", error: error });
      console.log('Error creating new user:', error);
    });
});

// update user data
router.put('/update-user/:uid', (req, res) => {
  // get the uid from the request params
  var uid = req.params.uid;
  // get the user data
  var userData = req.body;

  getAuth()
    .updateUser(uid, userData)
    .then((userRecord) => {
      // send back the updated user to the client (React Admin)
      res.json({ success: true, paylod: userRecord });
    })
    .catch((error) => {
      res.json({ success: false, message: "An error occurred.", error: error });
      console.log('Error updating user:', error);
    });
});

// update user data in firebase
router.put('/update-firebase-user/:uid', async (req, res) => {
  // get the uid from the request params
  var uid = req.params.uid;
  // get the user data
  var userData = req.body;

  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, userData);
    res.json({ success: true });
  } catch (err) {
    console.log('Error fetching addional user data:', err);
    res.json({ success: false, message: "An error occurred.", error: err });

  }
});

// set user as admin via firebase auth claims
router.get('/mark-as-admin/:uid', async (req, res) => {
  var uid = req.params.uid;
  getAuth()
    .setCustomUserClaims(uid, { admin: true })
    .then(() => {
      // The new custom claims will propagate to the user's ID token the
      // next time a new one is issued.
      res.status(200).json({ message: "User is marked as admin" })
    })
    .catch((error) => {
      res.status(500).json({ message: "An error occurred.", error: error });
      console.log('Error updating user:', error);
    });
});

// set user as public via firebase auth claims
router.post('/update-claims/:uid', async (req, res) => {
  var claims = req.body;
  var uid = req.params.uid;
  getAuth()
    .setCustomUserClaims(uid, claims)
    .then(() => {
      // The new custom claims will propagate to the user's ID token the
      // next time a new one is issued.
      res.status(200).json({ message: "User is marked as public" })
    })
    .catch((error) => {
      res.status(500).json({ message: "An error occurred.", error: error });
      console.log('Error updating user:', error);
    });
});

// check if user is admin via firebase auth claims
router.get('/is-admin/', async (req, res) => {
  var idToken = req.headers.authorization;
  console.log('token:', idToken)
  // Verify the ID token first.
  getAuth()
    .verifyIdToken(idToken)
    .then((claims) => {
      if (claims.admin === true) {
        // Allow access to requested admin resource.
        res.status(200).json({ isAdmin: true, claims });
      } else {
        res.status(200).json({ isAdmin: false, claims });
      }
    })
    .catch((error) => {
      res.status(500).json({ message: "An error occurred.", error: error });
      console.log('Error updating user:', error);
    });
});

// disable by uid
router.get('/disable-by-uid/:uid', async (req, res) => {
  var uid = req.params.uid;
  getAuth().updateUser(uid, { disabled: true })
    .then((userRecord) => {
      res.status(200).json({ message: 'User is disabled', user: userRecord });

    })
    .catch((error) => {
      res.status(500).json({ message: "An error occurred.", error: error });
      console.log('Error updating user:', error);
    });
})

module.exports = router;