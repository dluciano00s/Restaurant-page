function loadContact() {
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "Contact us";

    const phone = document.createElement("p");
    phone.textContent = "Phone 123 456 0303";

    content.appendChild(heading);
    content.appendChild(phone);
}

export default loadContact;