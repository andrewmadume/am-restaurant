import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu as MenuIcon,
  X,
  Utensils,
  Leaf,
  Wine,
  Heart,
  CalendarDays,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  Copy,
} from "lucide-react";
import {
  restaurant as r,
  menu,
  categories,
  gallery,
  photo,
  type Dish,
} from "./config";
import "./style.css";
import { phonePattern, enquiryLinks } from "./enquiry";

const nav = [
  ["home", "Home"],
  ["about", "About Us"],
  ["menu", "Menu"],
  ["gallery", "Gallery"],
  ["events", "Events"],
  ["reservations", "Reservations"],
  ["contact", "Contact"],
];
const titles: Record<string, string> = {
  home: "Exceptional Food. Unforgettable Experiences.",
  about: "Good food. Great company.",
  menu: "A little something for every craving.",
  gallery: "A taste of the experience.",
  events: "Make an occasion of it.",
  reservations: "Your next memorable meal starts here.",
  contact: "We’d love to hear from you.",
};
function route() {
  return location.hash.slice(1).split("?")[0] || "home";
}
function Brand() {
  return (
    <span className="brand">
      {r.logo ? (
        <img className="brand-logo" src={r.logo} alt="" />
      ) : (
        <span className="monogram">AM</span>
      )}
      <span>
        {r.name.toUpperCase()}
        <small>FOOD · PEOPLE · MOMENTS</small>
      </span>
    </span>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function LinkButton({
  to,
  children,
  outline = false,
}: {
  to: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <a className={`button ${outline ? "outline" : ""}`} href={`#${to}`}>
      {children}
    </a>
  );
}
function PageHead({ page, label }: { page: string; label: string }) {
  return (
    <div className="page-head">
      <Eyebrow>{label}</Eyebrow>
      <h1>{titles[page]}</h1>
      <p>Pull up a chair. Take your time. Enjoy the moment.</p>
    </div>
  );
}
function DishCard({ dish }: { dish: Dish }) {
  return (
    <article className="dish">
      <div className="dish-image">
        <img
          src={photo(dish.image)}
          alt={`Illustrative ${dish.name.toLowerCase()}`}
          loading="lazy"
          width="900"
          height="650"
        />
        {dish.dietary && (
          <span className="diet">
            <Leaf size={13} />
            {dish.dietary}
          </span>
        )}
      </div>
      <div className="dish-body">
        <p className="small-caps">{dish.category} · SAMPLE DISH</p>
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>
        <div className="dish-bottom">
          <span>
            {dish.price === null
              ? "Price to be confirmed"
              : new Intl.NumberFormat(r.locale, {
                  style: "currency",
                  currency: r.currency,
                }).format(dish.price)}
          </span>
          <span className="availability">
            {dish.available ? "Illustrative offering" : "Currently unavailable"}
          </span>
        </div>
      </div>
    </article>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-bg"
          src={photo("interior")}
          alt="Illustrative warmly lit restaurant interior with dining tables"
          fetchPriority="high"
          width="1920"
          height="1280"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <Eyebrow>WELCOME TO AM RESTAURANT</Eyebrow>
          <h1>
            Exceptional Food.
            <br />
            <em>Unforgettable</em>
            <br />
            Experiences.
          </h1>
          <p>
            Discover great food, warm hospitality and
            <br className="desktop" /> memorable dining at AM Restaurant.
          </p>
          <div className="actions">
            <LinkButton to="menu">Explore our menu</LinkButton>
            <LinkButton to="reservations" outline>
              Book a table
            </LinkButton>
          </div>
        </div>
        <div className="hero-bottom">
          <span>A PLACE TO EAT WELL. A REASON TO STAY.</span>
          <a href="#about">
            Discover our story <Plus size={16} />
          </a>
        </div>
      </section>
      <div className="values-strip">
        <span>
          <Utensils /> Thoughtfully prepared
        </span>
        <i />
        <span>
          <Leaf /> Fresh inspiration
        </span>
        <i />
        <span>
          <Heart /> Warm hospitality
        </span>
        <i />
        <span>
          <Wine /> Moments worth sharing
        </span>
      </div>
      <section className="section intro split">
        <div className="intro-images">
          <img
            src={photo("table")}
            alt="Illustrative beautifully set dining table"
            loading="lazy"
            width="700"
            height="800"
          />
          <div className="image-caption">
            There’s always room
            <br />
            for a good moment.
          </div>
        </div>
        <div>
          <Eyebrow>MORE THAN A MEAL</Eyebrow>
          <h2>
            Come for the food.
            <br />
            <em>Stay for the feeling.</em>
          </h2>
          <p>
            Some of the best moments happen around a table. A long-awaited
            catch-up. A quiet dinner for two. A celebration with the whole
            family.
          </p>
          <p>
            AM Restaurant is built around a simple idea: bring people together
            through great food and a warm welcome. Explore our vision for a
            dining experience that feels a little special, and entirely your
            own.
          </p>
          <a className="text-link" href="#about">
            Get to know AM Restaurant <Plus size={16} />
          </a>
        </div>
      </section>
      <section className="section featured">
        <div className="section-top">
          <div>
            <Eyebrow>GOOD FOOD, BEAUTIFULLY SIMPLE</Eyebrow>
            <h2>
              Something to <em>savour.</em>
            </h2>
          </div>
          <a className="text-link" href="#menu">
            Explore the menu <Plus size={16} />
          </a>
        </div>
        <p className="content-note">
          A little inspiration for your plate. Sample dishes and photography;
          our confirmed menu and prices are coming soon.
        </p>
        <div className="dish-grid">
          {menu.slice(0, 3).map((d) => (
            <DishCard key={d.name} dish={d} />
          ))}
        </div>
      </section>
      <section className="occasion-banner">
        <img
          src={photo("table")}
          alt="Illustrative restaurant table for a special evening"
          loading="lazy"
        />
        <div>
          <Eyebrow>MAKE ROOM FOR MEMORIES</Eyebrow>
          <h2>
            The little moments.
            <br />
            <em>The big occasions.</em>
          </h2>
          <p>
            From a dinner for two to a table full of your favourite people.
            <br />
            Explore ideas for your next get-together.
          </p>
          <LinkButton to="events">Explore occasions</LinkButton>
        </div>
      </section>
      <section className="section">
        <div className="section-top">
          <div>
            <Eyebrow>A GLIMPSE OF THE GOOD LIFE</Eyebrow>
            <h2>
              Set the <em>mood.</em>
            </h2>
          </div>
          <a href="#gallery" className="text-link">
            Step inside the gallery <Plus size={16} />
          </a>
        </div>
        <div className="gallery-preview">
          {["interior", "salad", "drink"].map((im, i) => (
            <a href="#gallery" key={im}>
              <img
                src={photo(im)}
                alt={
                  [
                    "Illustrative inviting dining space",
                    "Illustrative colourful fresh salad",
                    "Illustrative refreshing drink",
                  ][i]
                }
                loading="lazy"
                width="800"
                height="700"
              />
            </a>
          ))}
        </div>
        <p className="content-note">
          Inspiration gallery · Stock photography, not photographs of AM
          Restaurant.
        </p>
      </section>
      {r.testimonials.length > 0 && (
        <section className="section reviews">
          <Eyebrow>AROUND OUR TABLE</Eyebrow>
          <h2>Words from our guests.</h2>
          {r.testimonials.map((t) => (
            <blockquote key={t.name}>
              “{t.quote}”<cite>{t.name}</cite>
            </blockquote>
          ))}
        </section>
      )}
      <ReservationCTA />
    </>
  );
}
function ReservationCTA() {
  return (
    <section className="reservation-cta">
      <Eyebrow>WE’LL SAVE YOU A SEAT</Eyebrow>
      <h2>
        Good company.
        <br />
        <em>A table to remember.</em>
      </h2>
      <p>
        Plan your next visit. Prepare a reservation enquiry in a few simple
        steps.
      </p>
      <LinkButton to="reservations">Book a table</LinkButton>
      <small>
        Reservations are subject to availability and restaurant confirmation.
      </small>
    </section>
  );
}
function About() {
  return (
    <>
      <PageHead page="about" label="OUR STORY" />
      <section className="section split">
        <img
          className="portrait"
          src={photo("chef")}
          alt="Illustrative chef preparing fresh ingredients"
          loading="lazy"
          width="900"
          height="1000"
        />
        <div>
          <Eyebrow>THE AM PHILOSOPHY</Eyebrow>
          <h2>
            A warm welcome.
            <br />
            <em>An honest plate.</em>
          </h2>
          <p>
            AM Restaurant’s vision is simple: food that brings people together,
            in a place where everyone feels welcome.
          </p>
          <p>
            Our story starts with the experience we want to create — the
            pleasure of a thoughtfully prepared meal, the comfort of attentive
            hospitality, and the joy of time spent together.
          </p>
          <p>
            As we introduce AM Restaurant online, this space will grow with our
            own story, our people and our confirmed menu.
          </p>
        </div>
      </section>
      <section className="section principles">
        <div>
          <Leaf />
          <h3>Fresh thinking</h3>
          <p>
            Our approach puts ingredients first, with seasonal inspiration and
            thoughtful preparation at the heart of the dining concept.
          </p>
        </div>
        <div>
          <Utensils />
          <h3>Care on the plate</h3>
          <p>
            From the first bite to the final course, our aim is food prepared
            with attention, balance and a love of flavour.
          </p>
        </div>
        <div>
          <Heart />
          <h3>People at the heart</h3>
          <p>
            Our hospitality philosophy is about feeling at ease. A warm
            greeting, a comfortable table, and time to enjoy the company.
          </p>
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
function MenuPage() {
  const [category, setCategory] = useState("All dishes");
  const dishes = menu.filter(
    (d) => category === "All dishes" || d.category === category,
  );
  return (
    <>
      <PageHead page="menu" label="THE MENU PREVIEW" />
      <section className="section menu-section">
        <div className="notice">
          <Leaf size={21} />
          <p>
            <strong>A taste of what’s possible.</strong> This is an illustrative
            menu, not confirmed AM Restaurant offerings. Dishes, dietary
            details, availability and prices must be confirmed with the
            restaurant. Please mention any allergies in your enquiry.
          </p>
        </div>
        <div className="filters" aria-label="Menu categories">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              className={category === c ? "selected" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="results" role="status">
          {dishes.length} sample {dishes.length === 1 ? "dish" : "dishes"} ·{" "}
          {category}
        </p>
        <div className="dish-grid">
          {dishes.map((d) => (
            <DishCard key={d.name} dish={d} />
          ))}
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
function Gallery() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const filtered = gallery.filter(
    (g) => filter === "All" || g.category === filter,
  );
  useEffect(() => {
    if (index !== null) dialog.current?.showModal();
    else if (dialog.current?.open) {
      dialog.current.close();
      opener.current?.focus();
    }
  }, [index]);
  function step(n: number) {
    setIndex((i) =>
      i === null ? null : (i + n + gallery.length) % gallery.length,
    );
  }
  return (
    <>
      <PageHead page="gallery" label="THE GALLERY" />
      <section className="section">
        <p className="content-note center">
          A visual mood board for the AM experience. All images are illustrative
          stock photography.
        </p>
        <div className="filters">
          {["All", "Food", "Atmosphere", "Kitchen"].map((f) => (
            <button
              key={f}
              className={filter === f ? "selected" : ""}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filtered.map((g) => (
            <button
              key={g.image}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setIndex(gallery.indexOf(g));
              }}
              aria-label={`Enlarge ${g.title}`}
            >
              <img
                src={photo(g.image)}
                alt={`Illustrative: ${g.title}`}
                loading="lazy"
                width="900"
                height="800"
              />
              <span>
                {g.title}
                <Plus size={20} />
              </span>
            </button>
          ))}
        </div>
      </section>
      <dialog
        ref={dialog}
        className="lightbox"
        onCancel={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label="Image gallery viewer"
      >
        {index !== null && (
          <>
            <button
              className="close"
              onClick={() => setIndex(null)}
              aria-label="Close gallery"
            >
              <X />
            </button>
            <button
              className="previous"
              onClick={() => step(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>
            <img
              src={photo(gallery[index].image)}
              alt={`Illustrative: ${gallery[index].title}`}
            />
            <button
              className="next"
              onClick={() => step(1)}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
            <p>
              {gallery[index].title}{" "}
              <small>
                · Stock photography · {index + 1} / {gallery.length}
              </small>
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
function Events() {
  return (
    <>
      <PageHead page="events" label="OCCASIONS & EXPERIENCES" />
      <section className="section">
        <div className="notice">
          <CalendarDays />
          <p>
            <strong>Let’s imagine your occasion.</strong> These are suggested
            experiences. Services, group sizes and availability require
            confirmation from AM Restaurant.
          </p>
        </div>
        <div className="events-grid">
          {r.events.map((name, i) => (
            <article key={name}>
              <img
                src={photo(
                  ["table", "interior", "drink", "chef", "pasta", "salad"][
                    i % 6
                  ],
                )}
                alt={`Illustrative inspiration for ${name.toLowerCase()}`}
                loading="lazy"
                width="900"
                height="600"
              />
              <div>
                <h2>{name}</h2>
                <p>
                  {
                    [
                      "Another year, another reason to gather around something delicious.",
                      "Make time for the people who matter most.",
                      "Slow down and share an evening made for two.",
                      "Bring your team together beyond the everyday.",
                      "Make a special gathering feel personal.",
                      "Good food tastes even better in good company.",
                    ][i % 6]
                  }
                </p>
                <a
                  className="text-link"
                  href={`#contact?occasion=${encodeURIComponent(name)}`}
                >
                  Enquire about this occasion <Plus size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
function localDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function EnquiryForm({ reservation = false }: { reservation?: boolean }) {
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const handoff = enquiryLinks(r, message, reservation);
  const occasion =
    new URLSearchParams(location.hash.split("?")[1] || "").get("occasion") ||
    "";
  function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (name.length < 2) {
      setFeedback("Please enter your full name.");
      return;
    }
    if (!email) {
      setFeedback("Please enter your email.");
      return;
    }
    if (reservation) {
      const date = String(data.get("date"));
      const time = String(data.get("time"));
      if (
        date < localDate() ||
        new Date(`${date}T${time}`).getTime() <= Date.now()
      ) {
        setFeedback("Please choose a future date and time.");
        return;
      }
    }
    const text = [
      `Hello ${r.name},`,
      reservation
        ? "I would like to enquire about a table reservation."
        : "I would like to make an enquiry.",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${data.get("phone") || "Not supplied"}`,
      ...(reservation
        ? [
            `Date: ${data.get("date")}`,
            `Time: ${data.get("time")}`,
            `Guests: ${data.get("guests")}`,
          ]
        : []),
      `Message: ${String(data.get("message") || "").trim() || "None"}`,
    ].join("\n");
    setMessage(text);
    setCopied(false);
    setFeedback("Your request is prepared. It has not been sent or confirmed.");
  }
  return (
    <form
      className="enquiry-form"
      onSubmit={prepare}
      onChange={() => {
        if (message) {
          setMessage("");
          setFeedback("Details changed. Prepare your request again.");
        }
      }}
    >
      {!r.email && !r.whatsapp && (
        <p className="setup-notice">
          Online enquiry delivery is not yet available. You can prepare and copy
          your request here while the restaurant’s contact details are being
          added.
        </p>
      )}
      <div className="form-row">
        <label>
          Full name <span>*</span>
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Your full name"
          />
        </label>
        <label>
          Email address <span>*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label>
        Phone number {reservation && <span>*</span>}
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required={reservation}
          pattern={phonePattern}
          placeholder="Include your country code"
          maxLength={25}
        />
      </label>
      {reservation && (
        <>
          <div className="form-row">
            <label>
              Preferred date <span>*</span>
              <input type="date" name="date" min={localDate()} required />
            </label>
            <label>
              Preferred time <span>*</span>
              <input
                type="time"
                name="time"
                min={r.reservation.timeStart}
                max={r.reservation.timeEnd}
                step={r.reservation.timeStep}
                required
              />
            </label>
          </div>
          <p className="field-note">
            Enquiry times shown are provisional, not confirmed opening hours.
          </p>
          <label>
            Number of guests <span>*</span>
            <select name="guests" required defaultValue="2">
              {Array.from({ length: r.reservation.maxGuests }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i === 0 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </label>
        </>
      )}
      <label>
        {reservation ? "Special requests" : "Your message"}{" "}
        {!reservation && <span>*</span>}
        <textarea
          name="message"
          rows={4}
          maxLength={2000}
          required={!reservation}
          defaultValue={
            occasion ? `I’m interested in ${occasion.toLowerCase()}. ` : ""
          }
          placeholder={
            reservation
              ? "Tell us about allergies, an occasion or accessibility needs…"
              : "How can we help?"
          }
        />
      </label>
      <p className="field-note">
        Your details are used only to prepare this message in your browser.
        Nothing is stored on a server.
      </p>
      <button className="button" type="submit">
        {reservation ? "Book a table" : "Prepare enquiry"}
      </button>
      {feedback && (
        <p className="form-feedback" role="status">
          {feedback}
        </p>
      )}
      {message && (
        <div className="prepared">
          <h3>
            <Check size={19} /> Request prepared
          </h3>
          <pre>{message}</pre>
          <div className="actions">
            {r.whatsapp && (
              <a
                className="button"
                href={handoff.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Continue in WhatsApp
              </a>
            )}
            {r.email && (
              <a className="button outline-dark" href={handoff.email}>
                Continue in email
              </a>
            )}
            <button
              type="button"
              className="button outline-dark"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setCopied(true);
                } catch {
                  setFeedback(
                    "Copy unavailable. Select the prepared message to copy it manually.",
                  );
                }
              }}
            >
              <Copy size={16} />
              {copied ? "Copied" : "Copy request"}
            </button>
          </div>
          {!r.email && !r.whatsapp && (
            <p className="setup-notice">
              The restaurant’s enquiry email and WhatsApp number have not been
              supplied yet. You can copy your request, but online delivery is
              not available until these details are added.
            </p>
          )}
          <small>
            A prepared request is not a confirmed booking. Please wait for a
            reply from the restaurant.
          </small>
        </div>
      )}
    </form>
  );
}
function Reservations() {
  return (
    <>
      <PageHead page="reservations" label="RESERVATIONS" />
      <section className="section booking-layout">
        <div>
          <Eyebrow>MAKE YOURSELF AT HOME</Eyebrow>
          <h2>
            Let’s make
            <br />
            <em>a plan.</em>
          </h2>
          <p>
            A meal for two, a family catch-up or something worth celebrating.
            Tell us what you have in mind.
          </p>
          <img
            className="booking-image"
            src={photo("table")}
            alt="Illustrative welcoming restaurant table"
            loading="lazy"
            width="800"
            height="700"
          />
          <div className="booking-note">
            <CalendarDays />
            <p>
              <strong>A request, then a warm welcome.</strong>
              <br />
              Prepare your details, send them via an available contact channel,
              and wait for the restaurant to confirm your table.
            </p>
          </div>
        </div>
        <EnquiryForm reservation />
      </section>
    </>
  );
}
function ContactDetails() {
  return (
    <div className="contact-details">
      {[
        [Phone, "Phone", r.phone],
        [Mail, "Email", r.email],
        [MapPin, "Find us", r.address],
        [
          Clock,
          "Opening hours",
          r.hours.map((h) => `${h.day}: ${h.time}`).join(" · "),
        ],
      ].map(([Icon, label, value]) => {
        const I = Icon as typeof Phone;
        return (
          <div key={String(label)}>
            <I size={21} />
            <div>
              <h3>{String(label)}</h3>
              {value ? (
                label === "Phone" ? (
                  <a href={`tel:${r.phone.replace(/[^+\d]/g, "")}`}>
                    {String(value)}
                  </a>
                ) : label === "Email" ? (
                  <a href={`mailto:${r.email}`}>{String(value)}</a>
                ) : (
                  <p>{String(value)}</p>
                )
              ) : (
                <p className="muted">Details to be announced</p>
              )}
            </div>
          </div>
        );
      })}
      {r.whatsapp && (
        <a
          className="text-link"
          href={`https://wa.me/${r.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp
        </a>
      )}
      {r.mapUrl && (
        <a
          className="text-link"
          href={r.mapUrl}
          target="_blank"
          rel="noreferrer"
        >
          View our location on Google Maps
        </a>
      )}
      {r.social.map((s) => (
        <a
          className="text-link"
          href={s.url}
          key={s.name}
          target="_blank"
          rel="noreferrer"
        >
          {s.name}
        </a>
      ))}
    </div>
  );
}
function Contact() {
  return (
    <>
      <PageHead page="contact" label="LET’S TALK" />
      <section className="section booking-layout">
        <div>
          <Eyebrow>THERE’S A PLACE FOR YOU HERE</Eyebrow>
          <h2>
            Start a <em>conversation.</em>
          </h2>
          <p>
            Have a question, an occasion in mind or a special request? Prepare
            an enquiry and let’s take it from there.
          </p>
          <ContactDetails />
          <p className="content-note">
            Verified contact details, location, social accounts and operating
            hours will appear here once supplied by the restaurant.
          </p>
        </div>
        <EnquiryForm key={location.hash} />
      </section>
    </>
  );
}
function NotFound() {
  return (
    <section className="section not-found">
      <Eyebrow>404 · PAGE NOT FOUND</Eyebrow>
      <h1>A little off the menu.</h1>
      <p>Let’s get you back to the table.</p>
      <LinkButton to="home">Back to home</LinkButton>
    </section>
  );
}
function App() {
  const [page, setPage] = useState(route);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const change = () => {
      setPage(route());
      setOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title = `${page === "home" ? "Exceptional Food. Unforgettable Experiences." : nav.find((n) => n[0] === page)?.[1] || "Page not found"} | AM Restaurant`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        `${titles[page] || "AM Restaurant"} Explore AM Restaurant, our dining concept and reservation enquiries.`,
      );
  }, [page]);
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header>
        <a href="#home" aria-label="AM Restaurant home">
          <Brand />
        </a>
        <nav aria-label="Main navigation" className={open ? "open" : ""}>
          {nav.map(([id, label]) => (
            <a
              href={`#${id}`}
              aria-current={page === id ? "page" : undefined}
              key={id}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-book" href="#reservations">
          <CalendarDays size={16} /> Book a table
        </a>
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <MenuIcon />}
        </button>
      </header>
      <main id="main" tabIndex={-1}>
        {page === "home" ? (
          <Home />
        ) : page === "about" ? (
          <About />
        ) : page === "menu" ? (
          <MenuPage />
        ) : page === "gallery" ? (
          <Gallery />
        ) : page === "events" ? (
          <Events />
        ) : page === "reservations" ? (
          <Reservations />
        ) : page === "contact" ? (
          <Contact />
        ) : (
          <NotFound />
        )}
      </main>
      <footer>
        <div className="footer-top">
          <div>
            <a href="#home">
              <Brand />
            </a>
            <p>
              A place to eat well, feel welcome
              <br />
              and make a moment of it.
            </p>
            <small>Food · People · Moments</small>
          </div>
          <div>
            <h3>At our table</h3>
            {nav.slice(1, 5).map(([id, label]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Plan your visit</h3>
            <a href="#reservations">Reserve a table</a>
            <a href="#contact">Contact & location</a>
            <a href="#menu">Browse the menu</a>
            <p>Opening hours to be announced.</p>
          </div>
          <div>
            <h3>Keep in touch</h3>
            {r.email ? (
              <a href={`mailto:${r.email}`}>{r.email}</a>
            ) : (
              <p>Contact details coming soon.</p>
            )}
            {r.phone && <a href={`tel:${r.phone}`}>{r.phone}</a>}
            <a href="#contact">Make an enquiry</a>
            {r.social.map((s) => (
              <a href={s.url} key={s.name} target="_blank" rel="noreferrer">
                {s.name}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {r.name}. All rights reserved.
          </span>
          <span>
            Illustrative menu & imagery ·{" "}
            <a
              href="https://unsplash.com/license"
              target="_blank"
              rel="noreferrer"
            >
              Photos via Unsplash
            </a>
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top <ChevronUp size={16} />
          </button>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
