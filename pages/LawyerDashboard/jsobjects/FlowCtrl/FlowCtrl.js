export default {
    ex: async () => { 
        const f = CaseAnalyzer.files;
        
        if (!f || f.length === 0) {
            showAlert("Please upload a PDF", "warning");
            return;
        }

        try {
            showAlert("Agent flow initiated...", "info");
            
            const r = await apiRun.run(); 
            
            if (r && r.status === "success") {
                showAlert("Case structured successfully", "success");
                storeValue('res', r.payload); 
            } else {
                showAlert("Agent returned an error", "error");
            }
        } catch (e) {
            showAlert("Execution failed: " + e.message, "error");
        }
    }
}