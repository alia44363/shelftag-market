import AisleSign from "../components/AisleSign.jsx";

// TODO (team): put your real names and roles here.
// Student IDs go only in submission-links.txt (Moodle), not on this public site.
const TEAM = [
  { name: "Student 1 name", role: "Front end (React)" },
  { name: "Student 2 name", role: "Back end (Express + MongoDB)" },
  { name: "Student 3 name", role: "Auth, deployment and testing" },
];

export default function AboutPage() {
  return (
    <>
      <AisleSign number="i" title="About the store" subtitle="What ShelfTag Market is and who built it." />

      <div className="about">
        <section className="panel">
          <h2>What is ShelfTag Market?</h2>
          <p>
            ShelfTag Market is a small supermarket catalogue. Anyone can browse the shelves, search products by name,
            pick an aisle (category) and sort by name or price — all at the same time.
          </p>
          <p>
            Registered shoppers can add their own products. Only the person who added a product can edit or delete it.
          </p>
        </section>

        <section className="panel">
          <h2>How it is built</h2>
          <ul className="about__list">
            <li><strong>React</strong> — the pages you see (Single-Page App with React Router)</li>
            <li><strong>Express + Node.js</strong> — the API that the pages talk to</li>
            <li><strong>MongoDB + Mongoose</strong> — where products and users are saved</li>
            <li><strong>Sessions + cookies</strong> — keep you logged in; passwords are hashed with bcrypt</li>
            <li><strong>Render</strong> — hosts the site and the API</li>
          </ul>
        </section>

        <section className="panel">
          <h2>The team</h2>
          <div className="table-scroll">
            <table className="team-table">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Role</th>
                </tr>
              </thead>
              <tbody>
                {TEAM.map((member) => (
                  <tr key={member.name}>
                    <td>{member.name}</td>
                    <td>{member.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
