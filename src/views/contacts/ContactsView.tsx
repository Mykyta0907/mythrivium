import Image from "next/image";
import ContactForm from "@/widgets/contact-form/ContactForm";
import "./ContactsView.scss";


export default function ContactsView() {
  return (
      <div className="wrap contacts">
        <div className="contacts__main rise">
          <h1>Tell us about your collection</h1>
          <p className="lead">We are a studio that develops and creates digital art.</p>
          <ContactForm/>
        </div>
        <div className="art art--wide rise">
          <Image
              src="https://res.cloudinary.com/dvcngotdn/image/upload/v1770750992/eeac1a0920d190528ca5915a890eee43af08230f_gr1eoc.png"
              alt="" width={ 990 } height={ 660 } sizes="(max-width: 48rem) 100vw, 37.5rem" loading="eager"/>
        </div>
      </div>
  );
}
