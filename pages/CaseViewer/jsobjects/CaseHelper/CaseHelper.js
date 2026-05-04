export default {

  safeParse(data) {
    try {
      return typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      return {};
    }
  },

  getSelectedTitle() {
    return Select1.selectedOptionValue;
  },

  getMetadata() {
    const selected = this.getSelectedTitle();

    const row = Supabase_metadata.data.find(r => {
      const parsed = this.safeParse(r.data);
      return parsed.title === selected;
    });

    return row ? this.safeParse(row.data) : {};
  },

  // TEMP FIX: other tables ��� take latest row
  getFacts() {
    const row = Supabase_facts.data?.at(-1);
    return row ? this.safeParse(row.data) : {};
  },

  getStatutes() {
    const row = Supabase_statutes.data?.at(-1);
    return row ? this.safeParse(row.data) : {};
  },

  getPetitioner() {
    const row = Supabase_petitioner.data?.at(-1);
    return row ? this.safeParse(row.data) : {};
  },

  getRespondent() {
    const row = Supabase_respondent.data?.at(-1);
    return row ? this.safeParse(row.data) : {};
  },

  getEvidence() {
    const row = Supabase_evidence.data?.at(-1);
    return row ? this.safeParse(row.data) : {};
  }

};