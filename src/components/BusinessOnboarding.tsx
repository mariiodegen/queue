import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import {
  Store,
  MapPin,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Camera,
  Info,
} from "./icons";
import { SHOP_CATEGORIES } from "../lib/constants";
import { toast } from "sonner";
import { errorMessage } from "../lib/errorMessage";
import { Badge, Button, Textarea, inputClasses } from "./ui";
import { useCreateShopMutation } from "../store/api";

interface OnboardingProps {
  onComplete: () => void;
}

const STEPS = [
  { num: "01", title: "The basics", hint: "Name your business" },
  { num: "02", title: "Location", hint: "Category & address" },
  { num: "03", title: "Shop profile", hint: "Photo & description" },
  { num: "04", title: "Confirm launch", hint: "Review & go live" },
];

const BusinessOnboarding = ({ onComplete }: OnboardingProps) => {
  const { user } = useUser();
  const [createShop, { isLoading: submitting }] = useCreateShopMutation();
  const [step, setStep] = useState(1);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    category: string;
    location: string;
    description: string;
  }>({
    name: "",
    category: SHOP_CATEGORIES[0],
    location: "",
    description: "",
  });

  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const handleBack = () => setStep((current) => Math.max(1, current - 1));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5 MB");
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (submitting) return;
    if (!user) {
      toast.error("You need to sign in to create a business");
      return;
    }
    if (!imageFile) {
      toast.error("Please upload a shop photo");
      return;
    }

    try {
      await createShop({
        ownerId: user.id,
        ...formData,
        imageFile,
      }).unwrap();

      toast.success("Business created!", { description: "Welcome to Q-LINE." });
      onComplete();
    } catch (error) {
      toast.error("Failed to create business", {
        description: errorMessage(error),
      });
    }
  };

  const canContinue =
    step === 1
      ? formData.name.trim().length > 0
      : step === 2
        ? formData.location.trim().length > 0
        : step === 3
          ? formData.description.trim().length > 0 && !!imageFile
          : true;

  const handleNext = () => {
    if (!canContinue) return;
    if (step === 4) {
      void handleSubmit();
      return;
    }
    setStep((current) => current + 1);
  };

  return (
    <div className="max-w-5xl mx-auto grid md:grid-cols-[240px_1fr] gap-10 items-start">
      {/* Step rail */}
      <aside aria-label="Setup progress">
        <div className="flex gap-1.5 md:hidden mb-4" aria-hidden>
          {STEPS.map(({ num }, i) => (
            <div
              key={num}
              className={`h-1.5 flex-1 rounded transition-colors ${
                step >= i + 1 ? "bg-accent" : "bg-line"
              }`}
            />
          ))}
        </div>
        <p className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.2em] font-bold mb-4 md:mb-5">
          Setup · {step}/4
        </p>

        <ol className="hidden md:flex flex-col gap-2">
          {STEPS.map(({ num, title, hint }, i) => {
            const index = i + 1;
            const active = step === index;
            const done = step > index;
            return (
              <li
                key={num}
                aria-current={active ? "step" : undefined}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                  active
                    ? "bg-card border-ink"
                    : "border-transparent opacity-70"
                }`}
              >
                <span
                  className={`w-8 h-8 shrink-0 rounded-md flex items-center justify-center font-mono text-xs font-bold ${
                    done
                      ? "bg-success text-white"
                      : active
                        ? "bg-accent text-on-accent"
                        : "bg-surface text-ink-muted"
                  }`}
                >
                  {done ? <CheckCircle2 size={15} /> : num}
                </span>
                <div>
                  <p className="text-sm font-extrabold tracking-tight text-ink leading-tight">
                    {title}
                  </p>
                  <p className="text-[11px] font-medium text-ink-muted mt-0.5">
                    {hint}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </aside>

      {/* Active step */}
      <div className="bg-card rounded-xl border border-line p-8 md:p-12">
        <header className="mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent font-bold mb-3">
            Step {STEPS[step - 1].num}
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink">
            {STEPS[step - 1].title}
          </h2>
          <p className="text-ink-muted font-medium mt-1">
            {step === 1 && "What's the name of your business?"}
            {step === 2 && "Help customers find you."}
            {step === 3 && "Make a great first impression."}
            {step === 4 && "This is how your shop will look on Explore."}
          </p>
        </header>

        {step === 1 && (
          <div className="space-y-5">
            <label
              htmlFor="shop-name"
              className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.2em] font-bold ml-1"
            >
              Business name
            </label>
            <div className="relative">
              <Store
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
                size={18}
              />
              <input
                id="shop-name"
                autoFocus
                className={inputClasses + " pl-11 text-lg font-bold"}
                placeholder="e.g. The Razor's Edge"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="shop-category"
                className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.2em] font-bold ml-1"
              >
                Category
              </label>
              <select
                id="shop-category"
                className={inputClasses + " cursor-pointer font-bold"}
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                {SHOP_CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="shop-location"
                className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.2em] font-bold ml-1"
              >
                Business address
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
                  size={18}
                />
                <input
                  id="shop-location"
                  className={inputClasses + " pl-11 font-bold"}
                  placeholder="e.g. 42 Market St, Downtown"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.2em] font-bold ml-1">
                Shop photo
              </p>
              <label
                htmlFor="shop-photo"
                className="relative w-full h-48 border-2 border-dashed border-line rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-accent focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-card transition-colors overflow-hidden bg-surface group"
              >
                {preview ? (
                  <img
                    src={preview}
                    className="w-full h-full object-cover"
                    alt="Shop photo preview"
                  />
                ) : (
                  <div className="text-center">
                    <Camera
                      className="mx-auto text-ink-muted mb-3 group-hover:text-accent transition-colors"
                      size={30}
                    />
                    <span className="font-mono text-xs font-bold text-ink-muted uppercase tracking-[0.14em]">
                      Upload shop photo
                    </span>
                    <span className="block font-mono text-[10px] text-ink-muted mt-2">
                      PNG or JPG · up to 5 MB
                    </span>
                  </div>
                )}
                <input
                  id="shop-photo"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="shop-description"
                className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.2em] font-bold ml-1 flex items-center gap-1"
              >
                <Info size={13} /> Shop description
              </label>
              <Textarea
                id="shop-description"
                className="h-32"
                placeholder="Tell customers about your services..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="bg-card border border-line rounded-xl overflow-hidden max-w-md">
            <div className="h-44 bg-surface">
              {preview && (
                <img
                  src={preview}
                  className="w-full h-full object-cover"
                  alt="Shop preview"
                />
              )}
            </div>
            <div className="p-6 space-y-3">
              <div className="flex justify-between items-start gap-3">
                <h3 className="font-extrabold text-xl tracking-tight text-ink">
                  {formData.name}
                </h3>
                <Badge variant="accent">{formData.category}</Badge>
              </div>
              <p className="text-ink-muted text-sm flex items-center gap-1.5">
                <MapPin size={13} /> {formData.location}
              </p>
              <p className="text-ink-muted text-sm leading-relaxed mt-2">
                {formData.description}
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-line flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={step === 1 || submitting}
          >
            <ArrowLeft size={15} /> Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canContinue || submitting}
            size="lg"
            className="flex-1"
          >
            {step === 4 ? (
              <>
                <CheckCircle2 size={16} />{" "}
                {submitting ? "Creating…" : "Create business"}
              </>
            ) : (
              <>
                Next <ArrowRight size={16} />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BusinessOnboarding;
