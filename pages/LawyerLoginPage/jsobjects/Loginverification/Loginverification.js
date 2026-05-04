export default {
	executeLogin: async () => {
		try {
			// 1. Securely run the query with the inputs
			const response = await n_verify_lawyer.run({
				email: loginemail.text,
				password: loginpassword.text
			});

			// 2. Strict Verification: Check if we got exactly one user back
			if (response && response.length === 1) {
				const user = response[0]; // Get the user object

				// --- LOGIN SUCCESS ---

				// Use the data directly from the response for the alert
				showAlert(`Login successful! Welcome back ${user.first_name} ${user.last_name}!`, "success");

				// Store user data locally
				await storeValue("loggedInUser", user.first_name);
				await storeValue("lawyerFirstName", user.first_name);
				await storeValue("lawyerLastName", user.last_name);

				// Route to the homepage
				navigateTo('lawyerDashboard', {}, 'SAME_WINDOW');

			} else {
				// --- LOGIN FAILURE ---
				showAlert("Login failure: Incorrect email or password.", "error");
			}

		} catch (error) {
			// --- SYSTEM ERROR ---
			console.error("Login System Error:", error);
			showAlert("System error: Unable to process login.", "error");
		}
	}
}