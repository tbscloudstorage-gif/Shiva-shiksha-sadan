 

import NiceSelect from "@/ui/NiceSelect";
import { useState } from "react";


export default function ContactFormOne() {
    const [result, setResult] = useState("");
    const [subject, setSubject] = useState("");
 const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const form = event.currentTarget;

  if (!subject || subject.trim() === "Subject") {
    setResult("Please select a subject");
    return;
  }

  setResult("Sending...");

  const formData = new FormData(form);

  formData.set("access_key", "19619d88-a2af-43af-8877-fa79ea097158");
  formData.set("Enquiry Subject", subject);
  formData.set("subject", `New Website Enquiry - ${subject}`);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      form.reset();
      setSubject("");
      window.location.href = "/thank-you";
    } else {
      setResult(data.message || "Something went wrong");
    }
  } catch (error) {
    setResult("Unable to submit form. Please try again.");
  }
};

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   console.log('Contact form submitted');
  // };
  const selectHandler = (e: any) => {
  setSubject(e.text);
};

  return (
    <>
      <form onSubmit={onSubmit}>
        <div className="it-signup-input-wrap">
          <div className="row">
            <div className="col-md-6">
              <div className="it-signup-input mb-40">
                <label> Name</label>
                <input  required name="name" type="text" placeholder="Name"   />
              </div>
            </div>
            <div className="col-md-6">
              <div className="it-signup-input mb-40">
                <label>Email Address</label>
                <input required type="email" name="email" placeholder="abc@gmail.com
" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="it-signup-input mb-40">
                <label>Phone</label>
                <input  required type="text" name="phonenumber" placeholder="Phone" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="it-signup-input mb-40">
                <label>Subject</label>
                <div className="contact__select">
                  <NiceSelect
                    className=""
                    options={[
                      { value: "01", text: "Subject" },
                      { value: "02", text: " Enquiry " },
                      { value: "03", text: "Admissions" },
                      { value: "04", text: "Campus Visit" },
                      { value: "05", text: "Meeting Appointment" },
                      { value: "06", text: "Fees and Payments" },
                      { value: "07", text: "Certificates and Document verification" },
                      { value: "08", text: "Feedback or Complaint" },
                      { value: "09", text: "Work with Us" },
                      { value: "10", text: "Alumni" },
                       { value: "10", text: "Others" },
                    ]}
                    defaultCurrent={0}
                    onChange={selectHandler}
                    name="Subject"
                    placeholder="" />
         
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="it-signup-input mb-40">
              <label>Message</label>
              <textarea  name="message" placeholder="Message"></textarea>
            </div>
          </div>
          <div className="col-12">
            <button type="submit" className="it-btn-yellow theme-bg">
              <span>
                <span className="text-1">Send Message</span>
                <span className="text-2">Send Message</span>
              </span>
              <i>
                <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.0544 8.1364C15.4058 7.78492 15.4058 7.21508 15.0544 6.8636L9.3268 1.13604C8.97533 0.784567 8.40548 0.784567 8.05401 1.13604C7.70254 1.48751 7.70254 2.05736 8.05401 2.40883L13.1452 7.5L8.05401 12.5912C7.70254 12.9426 7.70254 13.5125 8.05401 13.864C8.40548 14.2154 8.97533 14.2154 9.3268 13.864L15.0544 8.1364ZM0.417969 7.5V8.4H14.418V7.5V6.6H0.417969V7.5Z" fill="currentcolor" />
                </svg>
              </i>
            </button>
          </div>
        </div>
              <span>{result}</span>

      </form>
    </>
  )
}
