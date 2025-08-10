import { PhotoIcon, UserCircleIcon } from '@heroicons/react/24/solid'
import axios from 'axios';
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';

export default function EditProfile() {
    const initialProfile = {
        _id: '',
        firstname: '',
        lastname: '',
        phone: '',
        email: '',
        address: '',
        about: '',
        words: ["Codeur professionnel", "un Concepteur d'interface utilisateur", "Développeur FullStack"],
        facebook: 'facebook.com',
        twitter: 'twitter.com',
        birthday: '01-01-2000',
        specialities: [
            {
                title: '',
                description: '',
                icon: '',
            },
        ],
        projects: [{
            image: '',
            title: '',
            description: '',
            icon: '',
            github: '',
            website: '',
        }],
        educations: [{
            title: '',
            description: '',
            date: '',
            university: ''
        }],
        designSkills: {
            title: '',
            percentage: Number
        },
        developmentSkills: {
            title: '',
            percentage: Number
        },
        experiences: [{
            title: '',
            description: '',
            startDate: '',
            endDate: '',
            company: '',
            location: ''
        }],
    }


    const [isFormSubmitted, setIsFormSubmitted] = useState(false);
    const [isSaveSuccess, setIsSaveSuccess] = useState(false);
    const [isSaveError, setIsSaveError] = useState(false);
    const [profile, setProfile] = useState(initialProfile);

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            getProfileById();
        }
    }, []);

    const getProfileById = () => {
        axios.get('http://localhost:5000/api/profiles/' + id)
            .then(res => {
                setProfile(res.data);
            })
            .catch(error => { })
    }

    const setValue = (e) => {
        let newProfile = profile;
        newProfile[e.target.name] = e.target.value;
        setProfile({ ...newProfile, ...profile });
    }

    const onSubmit = () => {
        setIsFormSubmitted(true);
        console.log(profile)
        if (profile.firstname && profile.lastname && profile.email && profile.phone && profile.address && profile.about) {
            // submit the data to db via API
            let profileToBeSaved = { ...profile, createdDate: new Date() };
            axios.put('http://localhost:5000/api/profiles/' + id, profileToBeSaved)
                .then(res => {
                    setIsSaveSuccess(true);
                    setIsSaveError(false);
                    navigate('/');
                })
                .catch(error => {
                    console.error('ERROR:', error);
                    setIsSaveSuccess(false);
                    setIsSaveError(true);
                })
        }
    }

    const addSpeciality = () => {
        let newProfile = profile;
        if (!newProfile.specialities) {
            newProfile.specialities = [];
        }
        newProfile.specialities.push({ title: 'Titre', description: 'Description' });
        setProfile({ ...newProfile, ...profile });
    }

    const deleteSpeciality = (index) => {
        let newProfile = profile;
        newProfile.specialities.splice(index, 1);
        setProfile({ ...newProfile, ...profile });
    }

    const setSpecialityValues = (index, attribute, value) => {
        let newProfile = profile;
        let speciality = newProfile.specialities[index];
        speciality[attribute] = value;
        newProfile.specialities[index] = speciality;
        setProfile({ ...newProfile, ...profile });
    }

    const addProject = () => {
        let newProfile = profile;
        if (!newProfile.projects) {
            newProfile.projects = [];
        }
        newProfile.projects.push({ title: 'Titre', description: 'Description', github: 'www.github.com', website: 'www.site.com' });
        setProfile({ ...newProfile, ...profile });
    }

    const deleteProject = (index) => {
        let newProfile = profile;
        newProfile.projects.splice(index, 1);
        setProfile({ ...newProfile, ...profile });
    }

    const setProjectValues = (index, attribute, value) => {
        let newProfile = profile;
        let project = newProfile.projects[index];
        project[attribute] = value;
        newProfile.projects[index] = project;
        setProfile({ ...newProfile, ...profile });
    }


    const addEducation = () => {
        let newProfile = profile;
        if (!newProfile.educations) {
            newProfile.educations = [];
        }
        newProfile.educations.push({ title: 'Titre', description: 'Description', date: '', university: 'Université de Tunis' });
        setProfile({ ...newProfile, ...profile });
    }

    const deleteEducation = (index) => {
        let newProfile = profile;
        newProfile.educations.splice(index, 1);
        setProfile({ ...newProfile, ...profile });
    }

    const setEducationValues = (index, attribute, value) => {
        let newProfile = profile;
        let education = newProfile.educations[index];
        education[attribute] = value;
        newProfile.educations[index] = education;
        setProfile({ ...newProfile, ...profile });
    }


    const addExperience = () => {
        let newProfile = profile;
        if (!newProfile.experiences) {
            newProfile.experiences = [];
        }
        newProfile.experiences.push({
            title: 'Titre',
            description: 'Description',
            startDate: '',
            endDate: '',
            company: '',
            location: ''
        });
        setProfile({ ...newProfile, ...profile });
    }

    const deleteExperience = (index) => {
        let newProfile = profile;
        newProfile.experiences.splice(index, 1);
        setProfile({ ...newProfile, ...profile });
    }

    const setExperienceValues = (index, attribute, value) => {
        let newProfile = profile;
        let education = newProfile.experiences[index];
        education[attribute] = value;
        newProfile.experiences[index] = education;
        setProfile({ ...newProfile, ...profile });
    }

    return (
        <div >

            <form>
                <div className="sm:container mt-4 mx-auto px-4" style={{ border: '1px solid lightgray', padding: '20px', borderRadius: 5 }}>
                    <div className="border-gray-900/10 pb-12">
                        <h2 className="text-base font-semibold text-primary leading-1 text-gray-900">Edit Profile</h2>
                        <p className="mt-1 text-sm leading-6 text-gray-600">
                            This information will be displayed publicly so be careful what you share.
                        </p>

                        <div className="border-b border-gray-900/10 pb-12">
                            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                                <div className="sm:col-span-3">
                                    <label htmlFor="first-name" className="block text-sm font-medium leading-6 text-gray-900">
                                        First name
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.firstname}
                                            type="text"
                                            name="firstname"
                                            id="first-name"
                                            autoComplete="given-name"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !profile.firstname &&
                                            <span className="text-danger">
                                                Firstname est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="last-name" className="block text-sm font-medium leading-6 text-gray-900">
                                        Last name
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.lastname}
                                            type="text"
                                            name="lastname"
                                            id="last-name"
                                            autoComplete="family-name"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !profile.lastname &&
                                            <span className="text-danger">
                                                Lastname est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                        Email address
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.email}
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !profile.email &&
                                            <span className="text-danger">
                                                Email est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                        Phone
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.phone}
                                            id="phone"
                                            name="phone"
                                            type="text"
                                            autoComplete="phone"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !profile.phone &&
                                            <span className="text-danger">
                                                Phone est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="col-span-full">
                                    <label htmlFor="street-address" className="block text-sm font-medium leading-6 text-gray-900">
                                        Mot de passe
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.password}
                                            type="password"
                                            name="password"
                                            id="password"
                                            autoComplete="street-address"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />

                                        {isFormSubmitted && !profile.address &&
                                            <span className="text-danger">
                                                L'adresse est requis
                                            </span>
                                        }
                                    </div>
                                </div>
                                <div className="sm:col-span-3">
                                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                        Facebook
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.facebook}
                                            id="facebook"
                                            name="facebook"
                                            type="text"
                                            autoComplete="facebook"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !profile.facebook &&
                                            <span className="text-danger">
                                                Facebook est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                        Twitter
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.twitter}
                                            id="twitter"
                                            name="twitter"
                                            type="text"
                                            autoComplete="phone"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !profile.twitter &&
                                            <span className="text-danger">
                                                Twitter est requis
                                            </span>
                                        }
                                    </div>
                                </div>


                                <div className="col-span-full">
                                    <label htmlFor="street-address" className="block text-sm font-medium leading-6 text-gray-900">
                                        Adresse
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.address}
                                            type="text"
                                            name="address"
                                            id="street-address"
                                            autoComplete="street-address"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />

                                        {isFormSubmitted && !profile.address &&
                                            <span className="text-danger">
                                                L'adresse est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="col-span-full">
                                    <label htmlFor="street-address" className="block text-sm font-medium leading-6 text-gray-900">
                                        Date de naissance
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={setValue}
                                            value={profile.birthday}
                                            type="text"
                                            name="birthday"
                                            id="birthdays"
                                            autoComplete="birthday"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />

                                        {isFormSubmitted && !profile.birthday &&
                                            <span className="text-danger">
                                                La date de naissance est requise
                                            </span>
                                        }
                                    </div>
                                </div>


                            </div>
                        </div>


                        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                            <div className="col-span-full">
                                <label htmlFor="about" className="block text-sm font-medium leading-6 text-gray-900">
                                    À propos
                                </label>
                                <div className="mt-2">
                                    <textarea
                                        onChange={setValue}
                                        value={profile.about}
                                        id="about"
                                        name="about"
                                        rows={3}
                                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    ></textarea>
                                    {isFormSubmitted && !profile.about &&
                                        <span className="text-danger">
                                            À propos est requis
                                        </span>
                                    }
                                </div>
                                <p className="mt-3 text-sm leading-6 text-gray-600">Write a few sentences about yourself.</p>
                            </div>
                            {/* 
                            <div className="col-span-full">
                                <label htmlFor="photo" className="block text-sm font-medium leading-6 text-gray-900">
                                    Photo
                                </label>
                                <div className="mt-2 flex items-center gap-x-3">
                                    <UserCircleIcon className="h-12 w-12 text-gray-300" aria-hidden="true" />
                                    <button
                                        type="button"
                                        className="rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                    >
                                        Change
                                    </button>
                                </div>
                            </div> */}

                            {/* <div className="col-span-full">
                                <label htmlFor="cover-photo" className="block text-sm font-medium leading-6 text-gray-900">
                                    Cover photo
                                </label>
                                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                                    <div className="text-center">
                                        <PhotoIcon className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                                        <div className="mt-4 flex text-sm leading-6 text-gray-600">
                                            <label
                                                htmlFor="file-upload"
                                                className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                                            >
                                                <span>Upload a file</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                            </label>
                                            <p className="pl-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    </div>


                    <div>
                        <label>
                            <strong>
                                Spécialités
                            </strong>
                        </label>
                        {profile.specialities.length == 0 &&
                            <p className="alert alert-warning">
                                Aucune spécialité trouvée.
                            </p>
                        }
                        {profile.specialities.map((item, index) => (
                            <div className="sm:container mt-4 mx-auto px-4" style={{ border: '1px solid lightgray', padding: '20px', borderRadius: 5 }}>
                                <label htmlFor="about" className="block text-primary text-md font-medium leading-9 text-gray-900">
                                    Spécialité {index + 1}
                                </label>
                                <div className="sm:col-span-full">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Titre
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setSpecialityValues(index, 'title', e.target.value)}
                                            value={item.title}
                                            id={"title-" + index}
                                            name="title"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.title &&
                                            <span className="text-danger">
                                                Le titre est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-full mt-3">
                                    <label htmlFor={"description-" + index} className="block text-sm font-medium leading-6 text-gray-900">
                                        Description
                                    </label>
                                    <div className="mt-2">
                                        <textarea
                                            onChange={(e) => setSpecialityValues(index, 'description', e.target.value)}
                                            value={item.description}
                                            id={"description-" + index}
                                            name="description"
                                            rows={3}
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        ></textarea>
                                        {isFormSubmitted && !item.description &&
                                            <span className="text-danger">
                                                La description est requis
                                            </span>
                                        }
                                    </div>
                                </div>


                                <button
                                    onClick={() => deleteSpeciality(index)}
                                    type="button"
                                    className="btn btn-danger mt-2"
                                >
                                    Supprimer la spécialité
                                </button>

                            </div>

                        ))}

                        <button
                            onClick={addSpeciality}
                            type="button"
                            className="btn btn-light mt-2"
                        >
                            Ajouter une spécialité
                        </button>
                    </div>

                    <br />
                    <hr />
                    <br />

                    <div>
                        <label>
                            <strong>
                                Projets
                            </strong>
                        </label>
                        {profile.projects.length == 0 &&
                            <p className="alert alert-warning">
                                Aucun projet trouvé.
                            </p>
                        }
                        {profile.projects.map((item, index) => (
                            <div className="sm:container mt-4 mx-auto px-4" style={{ border: '1px solid lightgray', padding: '20px', borderRadius: 5 }}>
                                <label htmlFor="about" className="block text-primary text-md font-medium leading-9 text-gray-900">
                                    Projet {index + 1}
                                </label>
                                <div className="sm:col-span-full">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Titre
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setProjectValues(index, 'title', e.target.value)}
                                            value={item.title}
                                            id={"title-" + index}
                                            name="title"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.title &&
                                            <span className="text-danger">
                                                Le titre est requis
                                            </span>
                                        }
                                    </div>
                                </div>
                                <div className="sm:col-span-3 mt-3">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Github
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setProjectValues(index, 'github', e.target.value)}
                                            value={item.github}
                                            id={"github-" + index}
                                            name="github"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.github &&
                                            <span className="text-danger">
                                                Le lien Github est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-3 mt-3">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Site web
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setProjectValues(index, 'website', e.target.value)}
                                            value={item.website}
                                            id={"website-" + index}
                                            name="website"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.website &&
                                            <span className="text-danger">
                                                Le site web est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-full mt-3">
                                    <label htmlFor={"description-" + index} className="block text-sm font-medium leading-6 text-gray-900">
                                        Description
                                    </label>
                                    <div className="mt-2">
                                        <textarea
                                            onChange={(e) => setProjectValues(index, 'description', e.target.value)}
                                            value={item.description}
                                            id={"description-" + index}
                                            name="description"
                                            rows={3}
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        ></textarea>
                                        {isFormSubmitted && !item.description &&
                                            <span className="text-danger">
                                                La description est requis
                                            </span>
                                        }
                                    </div>
                                </div>


                                <button
                                    onClick={() => deleteProject(index)}
                                    type="button"
                                    className="btn btn-danger mt-2"
                                >
                                    Supprimer le projet
                                </button>

                            </div>

                        ))}

                        <button
                            onClick={addProject}
                            type="button"
                            className="btn btn-light mt-2"
                        >
                            Ajouter un projet
                        </button>
                    </div>


                    <br />
                    <hr />
                    <br />

                    <div>
                        <label>
                            <strong>
                                Education
                            </strong>
                        </label>
                        {profile.educations.length == 0 &&
                            <p className="alert alert-warning">
                                Aucun éducation trouvée.
                            </p>
                        }
                        {profile.educations.map((item, index) => (
                            <div className="sm:container mt-4 mx-auto px-4" style={{ border: '1px solid lightgray', padding: '20px', borderRadius: 5 }}>
                                <label htmlFor="about" className="block text-primary text-md font-medium leading-9 text-gray-900">
                                    Education {index + 1}
                                </label>
                                <div className="sm:col-span-full">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Titre
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setEducationValues(index, 'title', e.target.value)}
                                            value={item.title}
                                            id={"title-" + index}
                                            name="title"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.title &&
                                            <span className="text-danger">
                                                Le titre est requis
                                            </span>
                                        }
                                    </div>
                                </div>
                                <div className="sm:col-span-3 mt-3">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Date
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setEducationValues(index, 'date', e.target.value)}
                                            value={item.date}
                                            id={"date-" + index}
                                            name="date"
                                            type="text"
                                            autoComplete="date"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.date &&
                                            <span className="text-danger">
                                                La date est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-3 mt-3">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Université
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setEducationValues(index, 'university', e.target.value)}
                                            value={item.university}
                                            id={"university-" + index}
                                            name="university"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.university &&
                                            <span className="text-danger">
                                                L'université est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-full mt-3">
                                    <label htmlFor={"description-" + index} className="block text-sm font-medium leading-6 text-gray-900">
                                        Description
                                    </label>
                                    <div className="mt-2">
                                        <textarea
                                            onChange={(e) => setEducationValues(index, 'description', e.target.value)}
                                            value={item.description}
                                            id={"description-" + index}
                                            name="description"
                                            rows={3}
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        ></textarea>
                                        {isFormSubmitted && !item.description &&
                                            <span className="text-danger">
                                                La description est requis
                                            </span>
                                        }
                                    </div>
                                </div>


                                <button
                                    onClick={() => deleteEducation(index)}
                                    type="button"
                                    className="btn btn-danger mt-2"
                                >
                                    Supprimer l'éducation
                                </button>

                            </div>

                        ))}

                        <button
                            onClick={addEducation}
                            type="button"
                            className="btn btn-light mt-2"
                        >
                            Ajouter une éducation
                        </button>
                    </div>


                    <br />
                    <hr />
                    <br />

                    <div>
                        <label>
                            <strong>
                                Expériences
                            </strong>
                        </label>
                        {profile.experiences.length == 0 &&
                            <p className="alert alert-warning">
                                Aucun expérience trouvée.
                            </p>
                        }
                        {profile.experiences.map((item, index) => (
                            <div className="sm:container mt-4 mx-auto px-4" style={{ border: '1px solid lightgray', padding: '20px', borderRadius: 5 }}>
                                <label htmlFor="about" className="block text-primary text-md font-medium leading-9 text-gray-900">
                                    Expérience {index + 1}
                                </label>
                                <div className="sm:col-span-full">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Titre
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setExperienceValues(index, 'title', e.target.value)}
                                            value={item.title}
                                            id={"title-" + index}
                                            name="title"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.title &&
                                            <span className="text-danger">
                                                Le titre est requis
                                            </span>
                                        }
                                    </div>
                                </div>
                                <div className="sm:col-span-3 mt-3">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Date de début
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setExperienceValues(index, 'startDate', e.target.value)}
                                            value={item.startDate}
                                            id={"startDate-" + index}
                                            name="startDate"
                                            type="text"
                                            autoComplete="startDate"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.startDate &&
                                            <span className="text-danger">
                                                La date est requis
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-3 mt-3">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Date de fin
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setExperienceValues(index, 'endDate', e.target.value)}
                                            value={item.endDate}
                                            id={"date-" + index}
                                            name="endDate"
                                            type="text"
                                            autoComplete="email"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.endDate &&
                                            <span className="text-danger">
                                                La date est requis
                                            </span>
                                        }
                                    </div>
                                </div>


                                <div className="sm:col-span-3 mt-3">
                                    <label htmlFor={"title-" + index} className="block text-sm  font-medium leading-6 text-gray-900">
                                        Compagnie
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            onChange={(e) => setExperienceValues(index, 'company', e.target.value)}
                                            value={item.company}
                                            id={"company-" + index}
                                            name="company"
                                            type="text"
                                            autoComplete="company"
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 f
                                        ocus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        />
                                        {isFormSubmitted && !item.company &&
                                            <span className="text-danger">
                                                La compagnie est requise
                                            </span>
                                        }
                                    </div>
                                </div>

                                <div className="sm:col-span-full mt-3">
                                    <label htmlFor={"description-" + index} className="block text-sm font-medium leading-6 text-gray-900">
                                        Description
                                    </label>
                                    <div className="mt-2">
                                        <textarea
                                            onChange={(e) => setExperienceValues(index, 'description', e.target.value)}
                                            value={item.description}
                                            id={"description-" + index}
                                            name="description"
                                            rows={3}
                                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                        ></textarea>
                                        {isFormSubmitted && !item.description &&
                                            <span className="text-danger">
                                                La description est requis
                                            </span>
                                        }
                                    </div>
                                </div>


                                <button
                                    onClick={() => deleteExperience(index)}
                                    type="button"
                                    className="btn btn-danger mt-2"
                                >
                                    Supprimer  l'expérience
                                </button>

                            </div>

                        ))}

                        <button
                            onClick={addExperience}
                            type="button"
                            className="btn btn-light mt-2"
                        >
                            Ajouter une expérience
                        </button>
                    </div>

                </div>
                <br />
                <div className="container mx-auto mb-4">
                    {isSaveError &&
                        <p className="alert alert-danger">
                            Une erreur s'est produite, veuillez réessayer.
                        </p>
                    }
                    {isSaveSuccess &&
                        <p className="alert alert-success">
                            Le profil est enregistré avec succès.
                        </p>
                    }
                    <br />
                    <button
                        onClick={onSubmit}
                        type="button"
                        className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        Enregistrer mon profil
                    </button>

                    <Link to="/" className="text-sm font-semibold leading-6 text-gray-900 ml-3">
                        Annuler
                    </Link>
                </div>
            </form>
        </div>
    )
}