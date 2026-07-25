const skillGroups = [
  { title: "Languages", items: ["C", "C++", "Python", "HTML / CSS / JS"] },
  { title: "Concepts", items: ["Data Structures", "OOP", "Socket Programming", "Databases & SQL"] },
  { title: "Tools", items: ["Streamlit", "MySQL", "Spring Boot", "Git & GitHub"] },
  { title: "Beyond code", items: ["Communication", "Critical thinking", "Leadership", "Dance Club @ PES"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="section__head reveal">
        <p className="section__index">04</p>
        <h2 className="section__title">Skills</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-block reveal" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
