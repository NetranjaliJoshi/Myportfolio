const Navbar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white p-4 z-50 flex justify-between">
      <h2
        className="text-xl font-bold cursor-pointer"
        onClick={() => scrollToSection("home")}
      >
        Portfolio
      </h2>

      <ul className="flex gap-6">
        <li className="cursor-pointer" onClick={() => scrollToSection("home")}>
          Home
        </li>
        <li
          className="cursor-pointer"
          onClick={() => scrollToSection("skills")}
        >
          Skills
        </li>
        <li
          className="cursor-pointer"
          onClick={() => scrollToSection("projects")}
        >
          Projects
        </li>
        <li
          className="cursor-pointer"
          onClick={() => scrollToSection("certificate")}
        >
          Certificate
        </li>
        <li className="cursor-pointer" onClick={() => scrollToSection("about")}>
          About
        </li>
        <li
          className="cursor-pointer"
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
