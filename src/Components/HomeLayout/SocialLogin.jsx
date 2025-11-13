import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';


const SocialLogin = () => {
    return (
        <div className=''>
            <h2 className='font-bold my-3'>Login With</h2>
            <div className='space-y-3'>
                <button className="btn btn-outline w-full"><FaGoogle className='text-blue-500' size={20}></FaGoogle>Login with Google</button>
                <button className="btn btn-outline w-full"><FaGithub size={20}></FaGithub>Login with Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;