export default {
	executeLogin: async () => {
		try {
			const response = await n_verify_lawyer.run({
				email: loginemail.text,
				password: loginpassword.text
			});

			if (response && response.length === 1) {
				// --- LOGIN SUCCESS: SECURE THE SESSION DATA ---
				const user = response[0];

				// Store the crucial data points so they are available globally
				await storeValue("lawyerFirstName", user.first_name);
				await storeValue("lawyerLastName", user.last_name);
				await storeValue("lawyerEmail", user.email);
				await storeValue("lawyerFirm", user.firm_name);
				await storeValue("lawyerBarNumber", user.bar_number);

				// Route to the dashboard
				navigateTo('lawyerpage', {}, 'SAME_WINDOW');

			} else {
				// --- LOGIN FAILURE ---
				navigateTo('LawyerLoginPage', {}, 'SAME_WINDOW');
			}

		} catch (error) {
			console.error("Login System Error:", error);
			navigateTo('LawyerLoginPage', {}, 'SAME_WINDOW');
		}
	}
}