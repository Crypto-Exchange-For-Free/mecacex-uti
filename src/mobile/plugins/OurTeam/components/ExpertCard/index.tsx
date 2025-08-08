import { LinkCustom } from "components";
import { OurTeam } from "modules";
import React from 'react';

interface ExpertCardProps {
    member: OurTeam
}

export function ExpertCard({ member }: ExpertCardProps) {
    return (
        <div className="expert-card">
            <LinkCustom to={`our-team/profile/${member.id}`}>
                <img 
                    className="expert-card__avatar" 
                    src={member.avatar} 
                    draggable={false}
                />
                <div className="expert-card__name">
                    {member.firstName + " " + member.lastName}
                </div>
                <div className="expert-card__role">
                    {member.role}
                </div>
            </LinkCustom>
        </div>
    );
}