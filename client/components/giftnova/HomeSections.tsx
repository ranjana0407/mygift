import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ArrowRight, Leaf, Gift, Timer, Moon, Globe2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface Category { name: string; slug: string; icon: string }
interface Serviceability { pincode: string; city?: string; eta?: string; serviceable: boolean }

export function Hero() {
  return (
    <section className="container mx-auto px-4 pt-6 md:pt-10">
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <motion.h1 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Send love in moments, make days unforgettable.
          </motion.h1>
          <p className="mt-3 text-muted-foreground">Flowers, cakes, and personalized gifts delivered lightning-fast across your city.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              {label:"30-min Delivery", icon: <Timer className="h-4 w-4"/>},
              {label:"Same-Day", icon: <Gift className="h-4 w-4"/>},
              {label:"Midnight", icon: <Moon className="h-4 w-4"/>},
              {label:"International", icon: <Globe2 className="h-4 w-4"/>},
            ].map((f)=> (
              <Badge key={f.label} className="glass">{f.icon}<span className="ml-1">{f.label}</span></Badge>
            ))}
          </div>
          <div className="mt-6 flex gap-2">
            <Button className="shadow-lg">
              Shop Bestsellers <ArrowRight className="ml-2 h-4 w-4"/>
            </Button>
            <Button variant="secondary" className="shadow-lg">
              Explore Personalized
            </Button>
          </div>
        </div>
        <motion.div initial={{opacity:0,scale:0.98}} animate={{opacity:1,scale:1}} transition={{duration:0.6}} className="relative">
          <div className="glass rounded-3xl p-4 md:p-6 soft-shadow">
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {["Flowers","Cakes","Plants","Chocolates","Hampers","Personalized"].map((t,i)=> (
                <div key={t} className="rounded-2xl aspect-square bg-gradient-to-br from-white to-white/70 grid place-items-center text-sm font-semibold text-foreground/80">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-fuchsia-400 grid place-items-center text-white shadow-md">
                    {i%2? <Leaf className="h-5 w-5"/> : <Gift className="h-5 w-5"/>}
                  </div>
                  <span className="mt-2">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function PincodePrompt() {
  const { data, refetch, isFetching } = useQuery<Serviceability>({
    queryKey:["serviceability","110001"],
    queryFn: async ()=> (await import("@/lib/api")).apiGet(`/api/serviceability?pincode=110001`),
    enabled:false,
  });
  return (
    <section className="container mx-auto px-4 mt-8">
      <div className="glass rounded-2xl p-4 md:p-6 flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-lg">Check delivery to your pincode</h3>
          <p className="text-sm text-muted-foreground">Get exact ETA and available slots</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Input placeholder="Enter pincode" inputMode="numeric" maxLength={6} aria-label="Pincode" />
          <Button onClick={()=>refetch()} disabled={isFetching}>{isFetching? "Checking...":"Check"}</Button>
        </div>
        {data && (
          <div className="text-sm md:ml-4">
            {data.serviceable ? (
              <span className="text-green-600">Delivering to {data.city}. ETA {data.eta}</span>
            ) : (
              <span className="text-red-600">Not serviceable yet</span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export function CategoriesGrid() {
  const { data, isLoading } = useQuery<Category[]>({
    queryKey:["categories"],
    queryFn: async ()=> (await import("@/lib/api")).apiGet("/api/categories"),
  });
  return (
    <section className="container mx-auto px-4 mt-10">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-xl">Top Categories</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
        {isLoading && Array.from({length:6}).map((_,i)=> (
          <div key={i} className="rounded-2xl aspect-square bg-white/60 animate-pulse"/>
        ))}
        {data?.map((c)=> (
          <div key={c.slug} className="group rounded-2xl aspect-square bg-white/70 hover:bg-white/90 transition-colors grid place-items-center text-center p-3 soft-shadow">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-fuchsia-400 grid place-items-center text-white shadow-md">
              <Gift className="h-6 w-6"/>
            </div>
            <div className="mt-2 font-medium">{c.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MembershipBanner() {
  return (
    <section className="container mx-auto px-4 mt-12">
      <div className="rounded-3xl overflow-hidden relative soft-shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-fuchsia-300/20 to-emerald-300/20"/>
        <div className="relative grid md:grid-cols-2 gap-4 p-6 md:p-10 bg-white/60">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold">SELECT Membership</h3>
            <p className="text-muted-foreground mt-2">5% wallet cashback, free standard delivery, slot discounts and priority support.</p>
            <Button className="mt-4">Join Now</Button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              {t:"Cashback"},
              {t:"Free Delivery"},
              {t:"Priority"},
            ].map((i)=> (
              <div key={i.t} className="glass rounded-2xl p-4 text-center">
                <div className="h-10 w-10 mx-auto rounded-xl bg-gradient-to-br from-primary to-fuchsia-400 grid place-items-center text-white mb-2">
                  <Leaf className="h-5 w-5"/>
                </div>
                <div className="text-sm font-medium">{i.t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CorporateBanner() {
  return (
    <section className="container mx-auto px-4 mt-10">
      <div className="glass rounded-2xl p-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg">Corporate & Bulk Gifting</h3>
          <p className="text-sm text-muted-foreground">Custom hampers, branding, and PAN-India delivery.</p>
        </div>
        <Button>Enquire</Button>
      </div>
    </section>
  );
}

export function ReviewsCarousel() {
  const items = [
    {name:"Aarav", text:"Beautiful flowers delivered within an hour!"},
    {name:"Meera", text:"Loved the personalized mug quality."},
    {name:"Kabir", text:"Midnight delivery right on time, great service."},
  ];
  return (
    <section className="container mx-auto px-4 mt-12 mb-12">
      <h3 className="font-semibold text-xl mb-3">What people say</h3>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {items.map((r)=> (
          <div key={r.name} className="min-w-[260px] glass rounded-2xl p-4">
            <div className="font-medium">{r.name}</div>
            <p className="text-sm text-muted-foreground mt-1">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


// --- keep your named exports above ---

export default function HomeSections() {
  return (
    <>
      <Hero />
      <PincodePrompt />
      <CategoriesGrid />
      <MembershipBanner />
      <CorporateBanner />
      <ReviewsCarousel />
    </>
  );
}

