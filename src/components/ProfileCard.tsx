import React from "react";
import "./ProfileCard.css";


interface ProfileCardProps{
name:string;
bio:string;
age:number;
avatar:string;
}
export default function ProfileCard(props:ProfileCardProps){
    return(
        <div className="profile-card">
            <img src={props.avatar} alt={`${props.name}'s avatart url`} />
            <h2>{props.name}</h2>
            <p>{props.bio}</p>
            <p>{props.age} Year old</p>
        </div>

    );
}