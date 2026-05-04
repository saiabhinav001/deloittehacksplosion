export default {
	handleLogout: async () => {
		// 1. Show a loading message to make the UI feel responsive
		showAlert("Logging out safely...", "info");

		// 2. Clear the stored lawyer data so the app "forgets" the user
		// This prevents someone else from seeing the previous lawyer's cases
		await clearStore();

		// 3. Show the success message
		showAlert("Successfully logged out!", "success");

		// 4. Navigate back to your Login Page
		// Replace 'LawyerLoginPage' with the exact name of your login page
		navigateTo('LawyerLoginPage', {}, 'SAME_WINDOW');
	}
}