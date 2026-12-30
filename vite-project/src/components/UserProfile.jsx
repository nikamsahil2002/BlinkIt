import { useAuth } from '../context/AuthContext';
import { IoClose } from "react-icons/io5";
import './UserProfile.css';

const UserProfile = ({setShowUserProfile}) => {
    const { user, setUser } = useAuth();
    return (
        <div className="user-profile">
            <div className="user-profile-content">
                <div className='header'>
                    <p className="user-profile-title">Profile</p>
                    <IoClose className='close' onClick={()=> setShowUserProfile(false)}/>
                </div>
                <p className='user-name-feild'>Name</p>
                <input key='name' type='text' className='user-input' value={user.name}></input>
                <p className='user-name-feild'>Email</p>
                <input key='email'  type='text' className='user-input' value={user.email}></input>
                <button className='user-button' onClick={()=> {
                    setUser(null);
                    setShowUserProfile(false);
                }}>
                    Logout
                </button>
            </div>
        </div>
    )
}

export default UserProfile;
