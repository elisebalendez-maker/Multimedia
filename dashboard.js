
// ==========================================
// PAWSOME - DASHBOARD MANAGEMENT
// ==========================================

// LOAD SAVED DATA
let users = JSON.parse(localStorage.getItem("pawsomeUsers")) || [];
let pets = JSON.parse(localStorage.getItem("pawsomePets")) || [];

let currentUser = JSON.parse(
    localStorage.getItem("pawsomeCurrentUser")
) || null;

let html5QrCode = null;


// ==========================================
// CHECK LOGIN
// ==========================================

if (!currentUser) {
    window.location.href = "index.html";
}


// ==========================================
// SAVE PETS
// ==========================================

function savePets() {
    localStorage.setItem("pawsomePets", JSON.stringify(pets));
}


// ==========================================
// GENERATE UNIQUE PET ID
// ==========================================

function generatePetID() {
    return "PAW-" +
        Date.now().toString(36).toUpperCase() +
        "-" +
        Math.random().toString(36).substring(2, 6).toUpperCase();
}


// ==========================================
// OWNER INFORMATION
// ==========================================

if (currentUser) {

    document.getElementById("welcomeName").textContent =
        "Hello, " + currentUser.name + "!";

    document.getElementById("ownerName").value =
        currentUser.name || "";

    document.getElementById("ownerPhone").value =
        currentUser.phone || "";

    document.getElementById("ownerEmail").value =
        currentUser.email || "";

}


// ==========================================
// PET REGISTRATION
// ==========================================

const petForm = document.getElementById("petForm");

petForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentUser) {
        alert("Please log in first.");
        window.location.href = "index.html";
        return;
    }

    const pet = {

        id: generatePetID(),

        ownerId: currentUser.id,
        ownerName: currentUser.name,
        ownerPhone: currentUser.phone,
        ownerEmail: currentUser.email,

        name: document.getElementById("petName").value.trim(),
        type: document.getElementById("petType").value,
        breed: document.getElementById("breed").value.trim(),
        color: document.getElementById("petColor").value.trim(),
        gender: document.getElementById("petGender").value,

        birthDate: document.getElementById("petBirthDate").value,

        height: document.getElementById("petHeight").value,
        weight: document.getElementById("petWeight").value,

        medical: document.getElementById("petMedical").value.trim(),
        allergies: document.getElementById("petAllergies").value.trim(),
        vaccination: document.getElementById("petVaccination").value.trim(),
        description: document.getElementById("petDescription").value.trim(),

        photo: "",
        status: "Registered"

    };

    const photoFile = document.getElementById("petPhoto").files[0];


    // COMPLETE REGISTRATION
    function completeRegistration() {

        pets.push(pet);

        savePets();

        showQRCode(pet);
        displayPets();

        petForm.reset();

        // Restore owner information
        document.getElementById("ownerName").value = currentUser.name;
        document.getElementById("ownerPhone").value = currentUser.phone;
        document.getElementById("ownerEmail").value = currentUser.email;

        alert("Pet registered successfully!");

    }


    // PROCESS PET PHOTO
    if (photoFile) {

        if (!photoFile.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {

            const image = new Image();

            image.onload = function() {

                const canvas = document.createElement("canvas");

                const maxSize = 500;

                let width = image.width;
                let height = image.height;

                if (width > height && width > maxSize) {

                    height = height * maxSize / width;
                    width = maxSize;

                } else if (height > maxSize) {

                    width = width * maxSize / height;
                    height = maxSize;

                }

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext("2d");

                context.drawImage(image, 0, 0, width, height);

                pet.photo = canvas.toDataURL("image/jpeg", 0.7);

                completeRegistration();

            };

            image.onerror = function() {
                alert("Unable to process the selected photo.");
            };

            image.src = reader.result;

        };

        reader.onerror = function() {
            alert("Unable to read the selected photo.");
        };

        reader.readAsDataURL(photoFile);

    } else {

        completeRegistration();

    }

});


// ==========================================
// QR CODE GENERATION
// ==========================================

function showQRCode(pet) {

    const result = document.getElementById("registrationResult");
    const qrContainer = document.getElementById("qrcode");
    const petId = document.getElementById("generatedPetId");

    qrContainer.innerHTML = "";

    result.classList.remove("hidden");

    petId.textContent = "Pet ID: " + pet.id;

    // CREATE PET INFORMATION PAGE LINK
    const petURL = new URL("pet.html", window.location.href);
    petURL.searchParams.set("id", pet.id);

    // GENERATE QR CODE
    new QRCode(qrContainer, {

        text: petURL.href,
        width: 220,
        height: 220,

        colorDark: "#294936",
        colorLight: "#FFFFFF",

        correctLevel: QRCode.CorrectLevel.M

    });

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

// ==========================================
// DOWNLOAD QR CODE
// ==========================================

document.getElementById("downloadQR").addEventListener("click", function() {

    const qrContainer = document.getElementById("qrcode");

    const qrImage = qrContainer.querySelector("img");
    const qrCanvas = qrContainer.querySelector("canvas");

    let imageURL = "";

    if (qrImage && qrImage.src) {

        imageURL = qrImage.src;

    } else if (qrCanvas) {

        imageURL = qrCanvas.toDataURL("image/png");

    }

    if (!imageURL) {
        alert("QR code is not ready yet.");
        return;
    }

    const link = document.createElement("a");

    link.href = imageURL;
    link.download = "PAWSOME-" + Date.now() + ".png";

    link.click();

});


// ==========================================
// DISPLAY MY PETS
// ==========================================

function displayPets() {

    const petList = document.getElementById("petList");

    petList.innerHTML = "";

    if (!currentUser) {
        return;
    }

    const myPets = pets.filter(function(pet) {

        return pet.ownerId === currentUser.id;

    });


    if (myPets.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";
        message.textContent = "You haven't registered any pets yet.";

        petList.appendChild(message);

        return;

    }


    myPets.forEach(function(pet) {

        const card = document.createElement("div");

        card.className = "pet-card";


        const image = document.createElement("img");

        image.className = "pet-card-image";
        image.alt = "Photo of " + pet.name;

        image.src = pet.photo ||
            "https://placehold.co/300x200?text=Pet+Photo";


        const details = document.createElement("div");

        details.className = "pet-card-details";


        const name = document.createElement("h3");

        name.textContent = pet.name;


        const type = document.createElement("p");

        type.textContent = "Type: " + pet.type;


        const breed = document.createElement("p");

        breed.textContent = "Breed: " + (pet.breed || "Not specified");


        const id = document.createElement("p");

        id.textContent = "Pet ID: " + pet.id;


        const viewButton = document.createElement("button");

        viewButton.type = "button";
        viewButton.textContent = "View QR Code";
        viewButton.className = "primary-btn";

        viewButton.addEventListener("click", function() {

            showQRCode(pet);

        });


        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "secondary-btn";

        deleteButton.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this pet?")) {

                pets = pets.filter(function(item) {

                    return item.id !== pet.id;

                });

                savePets();
                displayPets();

            }

        });


        details.appendChild(name);
        details.appendChild(type);
        details.appendChild(breed);
        details.appendChild(id);
        details.appendChild(viewButton);
        details.appendChild(deleteButton);

        card.appendChild(image);
        card.appendChild(details);

        petList.appendChild(card);

    });

}


// ==========================================
// QR CODE SCANNER
// ==========================================

document.getElementById("startScanner").addEventListener("click", async function() {

    const message = document.getElementById("scannerMessage");

    if (typeof Html5Qrcode === "undefined") {

        message.textContent = "Scanner library failed to load.";
        return;

    }

    try {

        if (!html5QrCode) {

            html5QrCode = new Html5Qrcode("reader");

        }

        message.textContent = "Starting camera...";

        await html5QrCode.start(

            { facingMode: "environment" },

            {
                fps: 10,
                qrbox: { width: 250, height: 250 }
            },

            function(decodedText) {

                html5QrCode.pause(true);

                findPet(decodedText);

            },

            function(errorMessage) {
                // Ignore unsuccessful scans.
            }

        );

        message.textContent = "Camera is active. Scan a PAWSOME QR code.";

    } catch (error) {

        message.textContent =
            "Unable to access camera. Please allow camera permission.";

    }

});


// ==========================================
// FIND PET USING QR CODE
// ==========================================

function findPet(decodedText) {

    const foundPet = document.getElementById("foundPet");

    foundPet.innerHTML = "";

    const prefix = "PAWSOME|";

    if (!decodedText.startsWith(prefix)) {

        foundPet.textContent = "Invalid PAWSOME QR code.";
        foundPet.classList.remove("hidden");

        return;

    }

    try {

        const qrContent = decodedText.substring(prefix.length);

        const scannedPet = JSON.parse(
            decodeURIComponent(qrContent)
        );

        const localPet = pets.find(function(item) {

            return item.id === scannedPet.id;

        });

        if (localPet && localPet.photo) {

            scannedPet.photo = localPet.photo;

        }

        displayFoundPet(scannedPet);

    } catch (error) {

        foundPet.textContent = "Unable to read this QR code.";
        foundPet.classList.remove("hidden");

    }

}


// ==========================================
// DISPLAY FOUND PET
// ==========================================

function displayFoundPet(pet) {

    const foundPet = document.getElementById("foundPet");

    foundPet.innerHTML = "";


    const heading = document.createElement("h2");

    heading.textContent = "🐾 Pet Found!";


    const image = document.createElement("img");

    image.className = "found-pet-image";
    image.alt = "Photo of " + pet.name;

    image.src = pet.photo ||
        "https://placehold.co/300x200?text=Pet+Photo";


    const name = document.createElement("h3");

    name.textContent = pet.name;


    const fields = [

        ["Pet ID", pet.id],
        ["Pet Type", pet.type],
        ["Breed", pet.breed],
        ["Color", pet.color],
        ["Gender", pet.gender],
        ["Date of Birth", pet.birthDate],
        ["Height", pet.height ? pet.height + " cm" : ""],
        ["Weight", pet.weight ? pet.weight + " kg" : ""],
        ["Medical Conditions", pet.medical],
        ["Allergies", pet.allergies],
        ["Vaccination", pet.vaccination],
        ["Other Information", pet.description],
        ["Owner", pet.ownerName]

    ];


    const information = document.createElement("div");


    fields.forEach(function(field) {

        const paragraph = document.createElement("p");

        paragraph.textContent =
            field[0] + ": " + (field[1] || "Not specified");

        information.appendChild(paragraph);

    });


    const contact = document.createElement("a");

    contact.href = "tel:" + pet.ownerPhone;
    contact.textContent = "Contact Pet Owner";
    contact.className = "primary-btn";


    foundPet.appendChild(heading);
    foundPet.appendChild(image);
    foundPet.appendChild(name);
    foundPet.appendChild(information);
    foundPet.appendChild(contact);

    foundPet.classList.remove("hidden");

    foundPet.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ==========================================
// STOP QR SCANNER
// ==========================================

async function stopScanner() {

    const message = document.getElementById("scannerMessage");

    if (html5QrCode && html5QrCode.isScanning) {

        try {

            await html5QrCode.stop();

            message.textContent = "Camera stopped.";

        } catch (error) {

            message.textContent = "Unable to stop scanner.";

        }

    } else {

        message.textContent = "Scanner is not currently active.";

    }

}

document.getElementById("stopScanner").addEventListener(
    "click",
    stopScanner
);


// ==========================================
// LOGOUT
// ==========================================

document.getElementById("logoutBtn").addEventListener("click", async function() {

    await stopScanner();

    localStorage.removeItem("pawsomeCurrentUser");

    window.location.href = "index.html";

});


// ==========================================
// INITIALIZE DASHBOARD
// ==========================================

displayPets();
