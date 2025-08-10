import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ListProfiles() {
    const [profileList, setProfileList] = useState([]);

    useEffect(() => {
        getListOfProfiles();
    }, []);

    const getListOfProfiles = () => {
        axios.get("http://localhost:5000/api/profiles")
            .then(res => {
                setProfileList(res.data);
            });
    }

    const onDeleteClick = (itemId, name) => {
        let confirm = window.confirm("Are you sure you want to delete: " + name + " ?");
        if (confirm) {
            deleteItem(itemId);
        }
    }

    const deleteItem = (itemId) => {
        axios.delete("http://localhost:5000/api/profiles/" + itemId)
            .then(res => {
                getListOfProfiles();
            });
    }
    return (
        <div className="sm:container mx-auto" style={{ border: '1px solid lightgray', padding: '20px', borderRadius: 5 }}>
            <h2 className="text-base font-semibold leading-1 text-gray-900">List of Profiles</h2>
            <Link to="create" className="btn btn-primary" >
                Create Profile
            </Link>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>
                            Action
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {profileList.map(item =>
                        <tr key={item._id}>
                            <td>
                                {item.firstname}  {item.lastname}
                            </td>
                            <td>
                                {item.email}
                            </td>
                            <td>
                                {item.phone}
                            </td>
                            <td>
                                <Link className="btn btn-primary" to={"/view/" + item._id}>
                                    View
                                </Link>
                                <Link className="btn btn-primary" to={"/edit/" + item._id}>
                                    Edit
                                </Link>
                                <button className="btn btn-danger" onClick={() => onDeleteClick(item._id, item.firstname + " " + item.lastname)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )}

                </tbody>
            </table>
        </div>
    );
}