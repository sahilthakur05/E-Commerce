import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [videos, setVideos] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const videoRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get("http://localhost:3500/api/food/", {
          withCredentials: true,
        });
        console.log(res);

        setVideos(res.data.foodItems || []);
      } catch (err) {
        console.error(err);
        setMessage(err.response?.data?.message || "");
        setError("Failed to load videos");
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  useEffect(() => {
    if (!videos.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch((err) => console.log("Play error:", err));
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.6 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, [videos]);

  const handleLike = async (item) => {
    console.log(item);

    try {
      const res = await axios.post(
        "http://localhost:3500/api/food/like",
        { foodId: item },
        { withCredentials: true }
      );
      console.log(res);

      if (res.data.like) {
        console.log("liked video");

        setVideos((prev) =>
          prev.map((v) =>
            v._id === item ? { ...v, likeCount: v.likeCount + 1 } : v
          )
        );
      } else {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item ? { ...v, likeCount: v.likeCount - 1 } : v
          )
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error)
    return (
      <div className="error">
        {error}, {message}
      </div>
    );

  return (
    <div className="reels-container">
      {videos.map((video, index) => (
        <div key={video._id} className="reel">
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={video.video}
            loop
            muted
            playsInline
          />
          <div className="overlay">
            <p className="description">{video.description}</p>

            {/* Like button + count from backend */}
            <button className="like-btn" onClick={() => handleLike(video._id)}>
              🤍 Like ({video.likeCount || 0})
            </button>

            {/* View Profile */}
            <button
              className="view-btn"
              onClick={() => navigate(`/profile/${video.foodPartner}`)}
            >
              View
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
