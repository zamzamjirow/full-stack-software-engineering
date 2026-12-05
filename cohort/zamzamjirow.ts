interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}
const zaam: CohortMember = {
    name: "Zamzam",
    location: "Kenya",
    goals: [
        "Become a full-stack developer",
        "Build useful applications",
        "Improve my problem-solving skills"
    ],
    githubUrl: "https://github.com/zamzamjirow"
};
function introduce(member: CohortMember): string {
return `Hi, I'm ${member.name} from ${member.location}. My goals are: ${member.goals.join(", ")}.`; ")}.`;
}
console.log(introduce(zaam));