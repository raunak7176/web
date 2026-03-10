import { Zap, ShieldCheck, Smartphone, CircleDollarSign } from "lucide-react"

const features = [
  {
    icon: Zap,
    titleHi: "तुरंत अलर्ट",
    titleEn: "Instant Alerts",
    description: "Get real-time job notifications on WhatsApp & Email the moment a new vacancy is posted.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: ShieldCheck,
    titleHi: "100% असली लिंक",
    titleEn: "100% Genuine Links",
    description: "Every job link is verified and points directly to official government websites.",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    icon: Smartphone,
    titleHi: "मोबाइल ऑप्टिमाइज़्ड",
    titleEn: "Mobile Optimized",
    description: "Designed for mobile users. Browse, save, and apply for jobs from your phone effortlessly.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: CircleDollarSign,
    titleHi: "पूरी तरह मुफ्त",
    titleEn: "Completely Free",
    description: "No hidden charges, no premium plans. Every feature is 100% free for all students.",
    color: "text-teal-500",
    bg: "bg-teal-500/10",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="features-heading">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <h2 id="features-heading" className="text-3xl font-extrabold text-foreground sm:text-4xl">
            {"हमें क्यों चुनें?"}
          </h2>
          <p className="mt-2 text-base text-muted-foreground md:text-lg">
            Why Choose True Jobs India
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map((feat) => {
            const Icon = feat.icon
            return (
              <div
                key={feat.titleEn}
                className="group rounded-2xl border border-gray-200 bg-white p-6 text-center transition-all duration-200 hover:border-primary/20 hover:shadow-md"
              >
                <div className="flex justify-center mb-5">
                    <div
                    className={`flex size-14 items-center justify-center rounded-2xl ${feat.bg} transition-transform duration-200 group-hover:scale-105`}
                    >
                    <Icon className={`size-7 ${feat.color}`} />
                    </div>
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {feat.titleHi}
                </h3>
                <p className="text-xs font-semibold text-primary">{feat.titleEn}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feat.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
