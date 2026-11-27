import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Activity,
  Award,
  Beer,
  Building2,
  CarFront,
  Check,
  Church,
  Cigarette,
  ClipboardCheck,
  Dices,
  Dumbbell,
  Facebook,
  Film,
  FileText,
  Flag,
  Flame,
  GraduationCap,
  Hammer,
  HandHeart,
  HeartPulse,
  Instagram,
  Landmark,
  Luggage,
  MapPin,
  Megaphone,
  MonitorSmartphone,
  Moon,
  Music,
  Plane,
  Salad,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Users,
  Utensils,
  Vote,
  Wallet,
  Wine,
  X,
  Youtube,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { asset } from "./data";
import type { Field, Section } from "./data";

type Photo = { image: number | string; caption: string };

export function Rating({ value }: { value: string }) {
  const [score, total] = value.split("/").map(Number);
  return (
    <span className="detail-rating" aria-label={value}>
      <span className="detail-rating-value" aria-hidden="true">
        {score}
        <small>/{total}</small>
      </span>
      <span className="detail-rating-steps" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < score ? "filled" : ""} />
        ))}
      </span>
    </span>
  );
}

function PhotoButton({
  photo,
  onOpen,
}: {
  photo: Photo;
  onOpen: (photo: Photo) => void;
}) {
  return (
    <button
      type="button"
      className="detail-photo-button"
      aria-label={`Enlarge photo: ${photo.caption}`}
      onClick={() => onOpen(photo)}
    >
      <img src={asset(photo.image)} alt={photo.caption} loading="lazy" />
    </button>
  );
}

function CaptionLine({ text }: { text: string }) {
  const measure = useRef<HTMLSpanElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useLayoutEffect(() => {
    const copy = measure.current;
    const box = copy?.parentElement?.parentElement;
    if (!copy || !box) return;
    let alive = true;
    const check = () => {
      if (!alive) return;
      const gap = parseFloat(getComputedStyle(copy).paddingRight);
      setScrolls(copy.offsetWidth - gap > box.clientWidth + 2);
    };
    check();
    document.fonts?.ready.then(check);
    const observer = new ResizeObserver(check);
    observer.observe(box);
    observer.observe(copy);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [text]);
  return (
    <span className="caption-clip">
      <span className="caption-text" data-scroll={scrolls}>
        <span ref={measure}>{text}</span>
        {scrolls && <span aria-hidden="true">{text}</span>}
      </span>
    </span>
  );
}

function Gallery({
  field,
  onOpen,
  images = field.images,
}: {
  field: Field;
  onOpen: (photo: Photo) => void;
  images?: (number | string)[];
}) {
  const captions = field.value.split(" · ");
  return (
    <div className="detail-gallery">
      {images?.map((image, i) => {
        const photo = { image, caption: captions[i] || field.label };
        return (
          <figure key={image}>
            <PhotoButton photo={photo} onOpen={onOpen} />
            <figcaption>
              <CaptionLine text={photo.caption} />
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function PhotoViewer({
  photo,
  onClose,
}: {
  photo: Photo;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    element?.showModal();
    return () => {
      element?.close();
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="detail-photo-dialog"
      aria-label={photo.caption}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="detail-photo-dialog-header">
        <p>{photo.caption}</p>
        <button type="button" aria-label="Close photo" onClick={onClose}>
          <X size={20} />
        </button>
      </div>
      <img src={asset(photo.image)} alt={photo.caption} />
    </dialog>
  );
}

export function LifestyleDetails({
  section,
  onViewHealth,
}: {
  section: Section;
  onViewHealth?: () => void;
}) {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [
    travel,
    destination,
    fitness,
    health,
    alcohol,
    brands,
    food,
    vehicle,
    smoking,
  ] = section.fields;

  const scoreTile = (label: string, raw: string, Icon: LucideIcon) => {
    const score = raw.match(/\d+\/\d+$/)?.[0];
    const context = score ? raw.slice(0, -score.length).trim() : "";
    return (
      <div>
        <dt>
          <Icon size={20} aria-hidden="true" />
          <span>{label}</span>
        </dt>
        <dd>{score ? <Rating value={score} /> : raw}</dd>
        {context && (
          <dd className="lifestyle-rating-context">
            {context.replace(/^\((.*)\)$/, "$1")}
          </dd>
        )}
      </div>
    );
  };

  const photoTile = (field: Field) => (
    <figure className="lifestyle-tile" key={field.label}>
      {field.image !== undefined && (
        <PhotoButton
          photo={{ image: field.image, caption: field.value }}
          onOpen={setPhoto}
        />
      )}
      <figcaption>{field.value}</figcaption>
    </figure>
  );

  const reasons = health.note
    ?.replace(/^Reasons:\s*/, "")
    .replace("High Cholestrol", "High cholesterol")
    .split(", ");

  return (
    <section className="panel profile-detail-card lifestyle-card">
      <header className="detail-card-header">
        <h2>Travel, food, drinks &amp; health / fitness</h2>
      </header>

      <section className="detail-content-block lifestyle-group">
        <h3>
          <Plane size={17} aria-hidden="true" /> Travel
        </h3>
        <dl className="detail-social-grid lifestyle-ratings lifestyle-ratings--single lifestyle-ratings--inline-label">
          {scoreTile("Travel interest", travel.value, Luggage)}
        </dl>
        <p className="detail-caption lifestyle-destination">
          Dream destination
        </p>
        {photoTile(destination)}
      </section>

      <section className="detail-content-block lifestyle-group">
        <h3>
          <HeartPulse size={17} aria-hidden="true" /> Health &amp; fitness
        </h3>
        <dl className="detail-social-grid lifestyle-ratings lifestyle-ratings--inline-label lifestyle-ratings--health">
          {scoreTile(
            "Obesity",
            fitness.value.split(" · ").at(-1) ?? "",
            Dumbbell,
          )}
          {scoreTile(health.label, health.value, Activity)}
        </dl>
        <div className="lifestyle-health-details">
          {reasons && (
            <div>
              <p className="detail-caption">Reasons</p>
              <ul>
                {reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          )}
          {onViewHealth && (
            <button
              type="button"
              className="button secondary"
              onClick={onViewHealth}
            >
              <FileText size={16} aria-hidden="true" /> View health document
            </button>
          )}
        </div>
      </section>

      <section className="detail-content-block lifestyle-group">
        <h3>
          <Utensils size={17} aria-hidden="true" /> Food &amp; drinks
        </h3>
        <dl className="detail-social-grid lifestyle-ratings lifestyle-ratings--single">
          {scoreTile("Alcohol habit", alcohol.value, Beer)}
        </dl>
        <div className="lifestyle-brands">
          <p className="detail-caption">
            <Wine size={16} aria-hidden="true" /> Favorite liquor brands
          </p>
          <Gallery
            field={brands}
            images={["/assets/old-monk.webp", "/assets/glenfiddich.webp"]}
            onOpen={setPhoto}
          />
        </div>
        <div className="lifestyle-photo-grid">
          {[food, smoking, vehicle].map(photoTile)}
        </div>
      </section>

      {photo && <PhotoViewer photo={photo} onClose={() => setPhoto(null)} />}
    </section>
  );
}

const othersIcons: Record<string, LucideIcon> = {
  "Political Fanatic": Vote,
  "Fav Local Politician": Users,
  "Fav National Politician": Landmark,
  "Fav Party": Flag,
  "Favourite Ideological Type": Megaphone,
  "Fav Baba/Cult Figure": Sparkles,
  "RSS Member": Flame,
  "Kids pro education": GraduationCap,
  "God Belief": Sun,
  "Ideal worship fanatic": HandHeart,
  Superstition: ShieldAlert,
  "Online E-Satta": Dices,
  "Favourite Apps": Smartphone,
  "Hobbies / Interests": Music,
};
const othersIcon = (field: Field) =>
  field.label === "Religion Fanatic"
    ? field.value.includes("Astrology")
      ? Moon
      : Church
    : othersIcons[field.label] || Star;

const socialIcons = [Youtube, Instagram, Facebook];
const qualityIcons = [
  Hammer,
  ShieldCheck,
  Wallet,
  ClipboardCheck,
  MonitorSmartphone,
];
const displayLabels: Record<string, string> = {
  Youtube: "YouTube",
  "Dream Material Purchase": "Dream purchase",
  "Fav Youtube Channel": "Favorite channels",
  "Fav Web-series or movie": "Movies & series",
  "Worksmanship/Skillfullness Finnese": "Craftsmanship & finesse",
  "Reliability/ Trust Score": "Reliability & trust",
  "Financial Management Savvyness": "Financial management",
  "Systematic & Organized": "Planning & organization",
  "Tech Friendly": "Technology",
  "Landmark Sites": "Landmark sites",
  "Marble Finness": "Marble finesse",
  "ePoxy finishing": "Epoxy finishing",
  "Price/sqft (Premiumness)": "Price / sq ft (premium)",
};
const displayLabel = (label: string) => displayLabels[label] || label;

function RatingRow({ field, icon: Icon }: { field: Field; icon: LucideIcon }) {
  return (
    <div className="detail-quality-row">
      <dt>
        <Icon size={20} aria-hidden="true" />
        <span>{displayLabel(field.label)}</span>
      </dt>
      {field.note && (
        <dd className="detail-quality-note">
          <p>{field.note}</p>
        </dd>
      )}
      <dd className="detail-quality-score">
        <Rating value={field.value} />
      </dd>
    </div>
  );
}

export function OthersDetails({ section }: { section: Section }) {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const religionLabel = "Religion Fanatic";
  const isReligionField = ({ label }: Field) =>
    [religionLabel, "God Belief", "Ideal worship fanatic"].includes(label);
  const religion = section.fields.filter(isReligionField);
  const firstReligion = religion[0];
  const favorites = [
    "Fav Local Politician",
    "Fav National Politician",
    "Fav Party",
  ];
  const affiliations = [
    "Favourite Ideological Type",
    "Fav Baba/Cult Figure",
    "RSS Member",
  ];
  const featureGroup = (labels: string[], title: string) => (
    <section className="others-gallery-group" key={title}>
      <h3>{title}</h3>
      <div className="others-feature-list">
        {labels.map((label) => {
          const field = section.fields.find((item) => item.label === label);
          if (!field) return null;
          const image =
            label === "RSS Member" ? field.images?.[2] : field.image;
          return (
            <figure className="lifestyle-tile" key={label}>
              {image !== undefined && (
                <PhotoButton
                  photo={{ image, caption: field.value }}
                  onOpen={setPhoto}
                />
              )}
              <figcaption>
                <span>
                  {label === "Favourite Ideological Type"
                    ? "Ideological type"
                    : label.replace(/^Fav /, "")}
                </span>
                <strong>
                  {label === "RSS Member" ? "Last 30 years" : field.value}
                </strong>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );

  const renderPhotos = (images: number[], caption: string) => (
    <div className="others-photos">
      {images.map((image) => (
        <PhotoButton key={image} photo={{ image, caption }} onOpen={setPhoto} />
      ))}
    </div>
  );

  return (
    <section className="panel profile-detail-card others-card">
      <header className="detail-card-header">
        <h2>{section.title}</h2>
      </header>
      <div className="others-grid">
        {section.fields.map((field, i) => {
          if (favorites.includes(field.label)) {
            return field.label === favorites[0]
              ? featureGroup(favorites, "Favorites")
              : null;
          }
          if (affiliations.includes(field.label)) {
            return field.label === affiliations[0]
              ? featureGroup(affiliations, "Religion & affiliations")
              : null;
          }
          if (field.label === "Superstition" && !field.value) return null;
          if (
            field.label === "Favourite Apps" ||
            field.label === "Hobbies / Interests"
          ) {
            const hobbies = field.label === "Hobbies / Interests";
            const [activity, score, ...captions] = field.value.split(" · ");
            const galleryField = hobbies
              ? { ...field, value: captions.join(" · ") }
              : field;
            return (
              <section className="others-gallery-group" key={field.label}>
                <h3>{hobbies ? "Hobbies & interests" : "Favorite apps"}</h3>
                {hobbies && (
                  <p className="others-activity">
                    {activity} <Rating value={score} />
                  </p>
                )}
                <Gallery field={galleryField} onOpen={setPhoto} />
              </section>
            );
          }
          if (isReligionField(field)) {
            if (field !== firstReligion) return null;
            return (
              <section
                className="others-item others-religion"
                key={religionLabel}
              >
                <span className="others-icon om-icon" aria-hidden="true">
                  ॐ
                </span>
                <div className="others-body">
                  <h3 className="others-label">Religion Fanatic</h3>
                  <dl className="detail-social-grid others-religion-list">
                    {religion.map((entry) => {
                      const [, detail, score] =
                        entry.value.match(/^(?:(.*?) · )?(\d\/4)$/) ?? [];
                      const astrology = detail === "Astrology Belief";
                      const label = astrology
                        ? detail
                        : entry.label === religionLabel
                          ? detail || entry.label
                          : entry.label;
                      const Icon = othersIcon(entry);
                      return (
                        <div key={label}>
                          <dt>
                            {label === "Hindutva" ? (
                              <span className="om-glyph" aria-hidden="true">
                                ॐ
                              </span>
                            ) : (
                              <Icon size={20} aria-hidden="true" />
                            )}
                            <span>{label}</span>
                          </dt>
                          <dd>
                            {score ? <Rating value={score} /> : "Not specified"}
                          </dd>
                          {detail && detail !== label && (
                            <dd className="others-religion-context">
                              {detail}
                            </dd>
                          )}
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </section>
            );
          }

          const Icon = othersIcon(field);
          const photos =
            field.images ?? (field.image !== undefined ? [field.image] : []);
          return (
            <div className="others-item" key={i}>
              <span className="others-icon" aria-hidden="true">
                {field.label === "Tharak Level" ? "😍" : <Icon size={18} />}
              </span>
              <div className="others-body">
                <p className="others-label">{field.label}</p>
                <p className="others-value">
                  {/^\d\/4$/.test(field.value) ? (
                    <Rating value={field.value} />
                  ) : (
                    field.value || (
                      <span className="not-specified">Not specified</span>
                    )
                  )}
                </p>
                {field.note && <p className="others-note">{field.note}</p>}
                {photos.length > 0 &&
                  renderPhotos(photos, field.value || field.label)}
              </div>
            </div>
          );
        })}
      </div>
      {photo && <PhotoViewer photo={photo} onClose={() => setPhoto(null)} />}
    </section>
  );
}

export default function ProfileDetails({ section }: { section: Section }) {
  const [photo, setPhoto] = useState<Photo | null>(null);
  if (section.id === "others") return <OthersDetails section={section} />;
  const media = section.id === "media";
  const fields = section.fields;
  return (
    <section
      className={`panel profile-detail-card ${media ? "media-detail-card" : "quality-detail-card"}`}
    >
      <header className="detail-card-header">
        <h2>{section.title}</h2>
        {section.subtitle && !media && (
          <span className="detail-quality-badge">
            <Award size={14} aria-hidden="true" />
            {section.subtitle}
          </span>
        )}
      </header>
      {section.subtitle && !media && (
        <p className="quality-hero">
          <strong>{section.subtitle.replace(/\s*\(.*\)$/, "")}</strong>
        </p>
      )}
      {media ? (
        <>
          <dl className="detail-social-grid">
            {fields.slice(0, 3).map((field, i) => {
              const Icon = socialIcons[i];
              return (
                <div key={field.label}>
                  <dt>
                    <Icon size={20} aria-hidden="true" />
                    <span>{displayLabel(field.label)}</span>
                  </dt>
                  <dd>
                    <Rating value={field.value} />
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className="detail-dream-purchase">
            <div>
              <p className="detail-caption">
                <CarFront size={16} aria-hidden="true" />
                {displayLabel(fields[3].label)}
              </p>
              <p className="detail-feature-value">{fields[3].value}</p>
            </div>
            <PhotoButton
              photo={{ image: fields[3].image!, caption: fields[3].value }}
              onOpen={setPhoto}
            />
          </div>
          {fields.slice(4).map((field, i) => {
            const Icon = field.label === "Fav Youtube Channel" ? Youtube : Film;
            return (
              <div className="detail-content-block" key={field.label}>
                <h3>
                  <Icon size={17} aria-hidden="true" />
                  {displayLabel(field.label)}
                </h3>
                <Gallery field={field} onOpen={setPhoto} />
              </div>
            );
          })}
        </>
      ) : (
        <>
          <dl className="detail-quality-ratings">
            {fields.slice(0, 5).map((field, i) => (
              <RatingRow
                key={field.label}
                field={field}
                icon={qualityIcons[i]}
              />
            ))}
          </dl>
          <div className="detail-content-block detail-landmarks">
            <h3>
              <Building2 size={18} aria-hidden="true" />
              {displayLabel(fields[5].label)}
            </h3>
            <Gallery field={fields[5]} onOpen={setPhoto} />
          </div>
          <div className="detail-content-block">
            <h3>
              <Hammer size={18} aria-hidden="true" />
              {fields[6].label}
            </h3>
            <dl className="detail-expertise">
              {fields[6].value
                .split(" · ")
                .reduce<string[][]>((rows, part, i, parts) => {
                  if (i % 2 === 0) rows.push([part, parts[i + 1]]);
                  return rows;
                }, [])
                .map(([rating, label]) => (
                  <div key={label}>
                    <dt>
                      <Check size={15} aria-hidden="true" />
                      {displayLabel(label)}
                    </dt>
                    <dd>
                      <Rating value={rating} />
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
          <div className="detail-content-block detail-education">
            <h3>
              <GraduationCap size={18} aria-hidden="true" />
              {fields[7].label}
            </h3>
            <div className="detail-education-body">
              <div>
                <div className="detail-education-value">
                  <span className="edu-check" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>{fields[7].value.split(" · ")[1]}</span>
                </div>
                <p className="detail-note">{fields[7].note}</p>
              </div>
              <div className="detail-education-score">
                <Rating value={fields[7].value.split(" · ")[0]} />
              </div>
            </div>
          </div>
          <dl className="detail-quality-ratings detail-price-rating">
            <RatingRow field={fields[8]} icon={MapPin} />
          </dl>
        </>
      )}
      {photo && <PhotoViewer photo={photo} onClose={() => setPhoto(null)} />}
    </section>
  );
}
