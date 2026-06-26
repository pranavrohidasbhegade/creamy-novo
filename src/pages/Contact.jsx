function Contact() {
  return (
    <div className="container py-5 text-white">
      <h1>Contact Us</h1>

      <form className="mt-4">
        <input
          className="form-control mb-3"
          placeholder="Name"
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
        />

        <textarea
          className="form-control mb-3"
          rows="5"
          placeholder="Message"
        ></textarea>

        <button className="btn btn-warning">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;