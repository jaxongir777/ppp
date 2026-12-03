
import React, { useState } from "react";
import Data from "../Datas";
import "./Cards.css";

const Cards = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const filteredData = Data.filter((item) => {
        const matchesSearch =
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.role.toLowerCase().includes(search.toLowerCase()) ||
            item.skill.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || item.status === filter;

        return matchesSearch && matchesFilter;
    });

    const onlineCount = Data.filter(
        (item) => item.status === "Online"
    ).length;

    return (
        <div className="team-page">

            <div className="team-header">
                <div>
                    <span className="top-label">OUR COMMUNITY</span>
                    <h1>Meet Our <span>Team.</span></h1>
                    <p>Bizning kreativ va professional jamoamiz bilan tanishing.</p>
                </div>

                <div className="team-stats">
                    <div className="stat">
                        <h2>{Data.length}</h2>
                        <p>Members</p>
                    </div>

                    <div className="stat">
                        <h2>{onlineCount}</h2>
                        <p>Online</p>
                    </div>
                </div>
            </div>

            <div className="team-controls">
                <input
                    type="text"
                    placeholder="Search members..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="filter-buttons">
                    {["All", "Online", "Offline"].map((item) => (
                        <button
                            key={item}
                            className={filter === item ? "active" : ""}
                            onClick={() => setFilter(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div className="team-grid">
                {filteredData.map((item) => (
                    <div className="team-card" key={item.id}>

                        <div className="card-image">
                            <img src={item.img} alt={item.name} />

                            <span className={`status ${item.status.toLowerCase()}`}>
                                {item.status}
                            </span>
                        </div>

                        <div className="card-content">
                            <span className="member-id">
                                MEMBER #{String(item.id).padStart(2, "0")}
                            </span>

                            <h2>{item.name}</h2>

                            <h4>{item.role}</h4>

                            <p className="bio">{item.bio}</p>

                            <div className="card-bottom">
                                <span className="skill">{item.skill}</span>
                                <span className="level">{item.level}</span>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            {filteredData.length === 0 && (
                <div className="empty">
                    <h2>Member topilmadi 😕</h2>
                    <p>Boshqa ism yoki yo'nalish bilan qidirib ko'ring.</p>
                </div>
            )}

        </div>
    );
};

export default Cards;
