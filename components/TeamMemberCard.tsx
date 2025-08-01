
import React from 'react';
import type { TeamMember } from '../types';

interface TeamMemberCardProps {
  member: TeamMember;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  return (
    <div className="bg-card dark:bg-muted/20 p-6 rounded-lg shadow-md text-center transition-transform transform hover:-translate-y-2">
      <img 
        src={member.imageUrl}
        alt={`Photo of ${member.name}`}
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover ring-4 ring-accent/20"
      />
      <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
      <p className="text-accent font-medium">{member.title}</p>
    </div>
  );
};

export default TeamMemberCard;