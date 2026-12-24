import ComplaintForm from "../components/ComplaintForm";

function SubmitComplaint() {
  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Submit Complaint</h1>
          <p className="page-subtitle">
            Report an issue related to classrooms, laboratories, library, or other campus facilities.
          </p>
        </div>
      </div>

      <ComplaintForm />
    </section>
  );
}

export default SubmitComplaint;
