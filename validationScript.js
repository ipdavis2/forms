    // JavaScript code for form validation
	// Prevent form from submitting

    document.getElementById("myForm").addEventListener("submit", function (myForm) {
        myForm.preventDefault();
        
        // Retrieve the input field value
        let formInput = document.getElementById("inputField").value;

        // Regular expression pattern for alphanumeric input
        let regex = /[a-zA-Z0-9]/;

        // Check if the input value matches the pattern
        if (regex.exec(formInput)) {
        // Valid input: display confirmation and submit the form
            window.alert("Form submitted!");
            // this should also submit the form
        }
        // Invalid input: display error message
        else {
            window.alert("Input cannot contain any special characters");
        }
    });