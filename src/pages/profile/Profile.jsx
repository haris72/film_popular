import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import axios from 'axios';

function Profile() {
  const [profileData, setProfileData] = useState({});
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // Fetch page content on mount
    async function fetchProfileData() {
      // Get the token from Local Storage to prove we are authorized in the GET request
      const token = localStorage.getItem('token');

      try {
        const result = await axios.get('http://localhost:3000/660/private-content', {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        setProfileData(result.data);
      } catch (e) {
        console.error(e);
      }
    }

    void fetchProfileData();
  }, [])

  return (
      <>
        <h1>Profile page</h1>

        <section>
          <h2>Details</h2>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </section>

        {Object.keys(profileData).length > 0 &&
            <section>
              <h2>Top secret profile content</h2>
              <h3>{profileData.title}</h3>
              <p>{profileData.content}</p>
            </section>
        }

        <p>Back to the <Link to="/">homepage</Link></p>
      </>
  );
}

export default Profile;