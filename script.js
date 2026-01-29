  function generateResume(event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phoneNumber").value.trim();
    const location = document.getElementById("location").value.trim();
    const summary = document.getElementById("summary").value.trim();
    const skills = document.getElementById("skills").value.trim();
    const education = document.getElementById("education").value.trim();
    const experience = document.getElementById("experience").value.trim();

    document.getElementById("d-Name").innerText = fullname;
    document.getElementById("d-Email").innerText = email;
    document.getElementById("d-Phone").innerText = phone;
    document.getElementById("d-Location").innerText = location;
    document.getElementById("d-Summary").innerText = summary;
    document.getElementById("d-Education").innerText = education;
    document.getElementById("d-Experience").innerText = experience;

    const skillsList = document.getElementById("d-Skills");
    skillsList.innerHTML = "";

    skills.split(",").forEach(skill => {
      if (skill.trim()) {
        const li = document.createElement("li");
        li.innerText = skill.trim();
        skillsList.appendChild(li);
      }
    });
  }