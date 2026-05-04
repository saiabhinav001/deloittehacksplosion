export default {
	submitCaseDocument: async () => {
		try {
			// 1. Session and Input Validation
			if (!appsmith.store.lawyerEmail) {
				showAlert('Session expired. Please log in again.', 'error');
				return; 
			}

			// Checking the correct FilePicker widget name
			if (!docUrl.files || docUrl.files.length === 0) {
				showAlert('Please attach a PDF document before submitting.', 'warning');
				return;
			}

			// 2. Upload the new document to the database
			// Removed the "1" and "Copy" suffixes so these exactly match your UI
			await n_upload_case.run({
				email: appsmith.store.lawyerEmail,     
				caseName: caseName.text,                
				caseDesc: caseDesc.text,                
				caseType: caseType.selectedOptionValue, 
				docUrl: docUrl.files[0].data            
			});

			// 3. Refresh the dashboard query so the new case shows up instantly
			await get_active_cases.run();

			// 4. Success Workflow
			showAlert('Case document securely uploaded!', 'success');

			resetWidget('caseName');
			resetWidget('caseDesc');
			resetWidget('caseType');
			resetWidget('docUrl');

			navigateTo('lawyerpage', {}, 'SAME_WINDOW');

		} catch (error) {
			showAlert('System Error: Failed to upload the document.', 'error');
			console.error("Document Upload Error:", error);
		}
	}
}