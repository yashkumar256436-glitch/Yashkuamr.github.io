const regForm = document.getElementById('regForm'); // Aapki form ki id ya class

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Page ko automatic refresh hone se rokne ke liye

    // Yahan aap apna validation logic likh sakte hain
    
    // Naya page kholne ke liye:
    window.location.href = "home.html"; 
});
const regForm = document.getElementById('regForm');

if (form) {
    form.addEventListener('submit', function(event) {
        // Form ko block karna taaki automatic submit na ho
        event.preventDefault(); 

        // IDs se data uthana
        const nameInput = document.getElementById("n");
        const emailInput = document.getElementById("e");
        const passwordInput = document.getElementById("p");

        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value.trim();

        // Email Pattern ko case-insensitive (/i) kiya taaki capital letter se galti na ho
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/i;

        // 1. Name Check (Min 3 chars)
        if (nameValue === "" || nameValue.length < 3) {
            alert("Galti: Naam kam se kam 3 akshar ka hona chahiye!");
            nameInput.focus();
            return false; 
        }

        // 2. Email Check
        if (!emailPattern.test(emailValue)) {
            alert("Galti: Kripya sahi Email address bharein (jaise: abc@gmail.com)!");
            emailInput.focus();
            return false; 
        }

        // 3. Password Check (Min 8 chars)
        if (passwordValue.length < 8) {
            alert("Galti: Password kam se kam 8 akshar ka hona chahiye!");
            passwordInput.focus();
            return false; 
        }

        // --- AGAR SAB SAHI HAI TOH HI YEH CHALEGA ---
        alert("Badhai ho! Aapka Registration Successful ho gaya hai.");
        
        // redirecting url check karein
        form.submit();
    });
}
