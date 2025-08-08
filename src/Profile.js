// Example.jsx

import { Card } from "./Card";
import image1 from "./image1.jpg";

export const Profile = () => {
  const handleGithub = () => {
    window.open("https://github.com/KiranAtyam-05", "_blank");
  };

  const handleLinkedIn = () => {
    window.open("https://linkedin.com/in/kiran-atyam-70ba77205", "_blank");
  };

  return (
    <section>
      <Card
        image1={image1}
        title="Kiran Atyam"
        subtitle="Frontend Developer"
        description="Empowering users through thoughtful design and user experience."
        onGithub={handleGithub}
        onLinkedIn={handleLinkedIn}
      />
    </section>
  );
};
