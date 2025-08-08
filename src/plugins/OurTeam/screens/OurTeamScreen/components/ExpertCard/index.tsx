import { LinkCustom } from "components";
import { OurTeam } from "modules";
import React from 'react';

interface ExpertCardProps {
    member: OurTeam
}

export function ExpertCard({ member }: ExpertCardProps) {
    return (
        <div className="our-team-screen__experts__list__card-wrapper">
            <LinkCustom to={`our-team/profile/${member.id}`}>
                <div className="our-team-screen__experts__list__card">
                    <img 
                        className="our-team-screen__experts__list__card__avatar" 
                        src={member.avatar} 
                        draggable={false}
                    />
                    <div className="our-team-screen__experts__list__card__name">
                        {member.firstName + " " + member.lastName}
                    </div>
                    <div className="our-team-screen__experts__list__card__desc">
                        {member.role}
                    </div>
                </div>
            </LinkCustom>
        </div>
    );
}