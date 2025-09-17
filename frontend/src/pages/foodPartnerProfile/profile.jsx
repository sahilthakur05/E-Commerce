import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./Profile.css";

const Profile = () => {
  const { id } = useParams();
  const [partner, setPartner] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:3500/api/profile/${id}`, {
          withCredentials: true,
        });
        const foods = res.data.foods || [];
        if (foods.length > 0) {
          setPartner(foods[0].foodPartner);
          setVideos(foods);
        }
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>{error}</p>;
  if (!partner) return <p>No profile found</p>;

  return (
    <div className="profile-container">
      {/* Partner Info */}
      <div className="partner-info">
        <div className="profile-pic">👤</div>
        <div>
          <h2>{partner.email}</h2>
          <p>Partner ID: {partner._id}</p>
        </div>
      </div>

      {/* Videos Grid */}
      <div className="videos-grid">
        {videos.map((video) => (
          <div key={video._id} className="video-card">
            <video src={video.video} muted loop playsInline />
            <div className="video-info">
              <p className="video-name">{video.name}</p>
              <p className="video-desc">{video.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
