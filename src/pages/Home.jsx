import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, Users, BookOpen, Video, Calendar, Globe,
  MessageCircle, Sparkles, ArrowLeft, CheckCircle,
  Star, Gift, Shield
} from "lucide-react";
import { motion, useInView } from "framer-motion";

const AnimatedSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const scrollToForm = () => {
    document.getElementById('join-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-amber-50/20 to-stone-50" dir="rtl" style={{ fontFamily: "'David Libre', 'Assistant', serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=David+Libre:wght@400;500;700&display=swap');
        
        .jerusalem-stone {
          background: linear-gradient(135deg, #E8DCC4 0%, #D4C5A9 100%);
        }
        
        .stone-texture {
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(232, 220, 196, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(212, 197, 169, 0.3) 0%, transparent 50%),
            linear-gradient(135deg, #F5EFE6 0%, #E8DCC4 100%);
        }
        
        .gold-accent {
          background: linear-gradient(135deg, #C9A961 0%, #B8860B 100%);
        }
        
        .kotel-shadow {
          box-shadow: 0 8px 32px rgba(184, 134, 11, 0.15);
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden stone-texture">
        {/* Decorative Stone Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: '#C9A961' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: '#D4C5A9' }} />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <Badge className="gold-accent text-white px-6 py-2 text-lg mb-6 kotel-shadow border-none">
              <Sparkles className="w-4 h-4 ml-2 inline" />
              קהילה עולמית של זוגות
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'David Libre', serif" }}
          >
            <span style={{ 
              background: 'linear-gradient(135deg, #B8860B 0%, #C9A961 50%, #6B8E23 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              לא רק ללמוד תורה –
            </span>
            <br />
            <span className="text-stone-800">לחיות אותה, יחד</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-stone-600 mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            קהילה עולמית של זוגות שמחוברים לתורה, לקהילה ולשליחות –
            <br />
            סביב הרב שמוביל ומחבר
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              onClick={scrollToForm}
              size="lg"
              className="gold-accent hover:opacity-90 text-white px-12 py-7 text-xl rounded-full kotel-shadow transition-all duration-300 transform hover:scale-105 border-none"
            >
              הצטרפו לקהילה
              <Heart className="w-6 h-6 mr-3 fill-current" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-stone-300 hover:border-yellow-700 bg-white/80 backdrop-blur-sm px-10 py-7 text-lg rounded-full transition-all duration-300 text-stone-700"
            >
              למדו עוד
              <ArrowLeft className="w-5 h-5 mr-3" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex justify-center gap-12 text-stone-500"
          >
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" style={{ color: '#B8860B' }} />
              <span>500+ זוגות בקהילה</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" style={{ color: '#6B8E23' }} />
              <span>40 מדינות</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-stone-800" style={{ fontFamily: "'David Libre', serif" }}>
              למה בכלל להצטרף?
            </h2>
            <p className="text-xl text-stone-500 text-center mb-16 max-w-2xl mx-auto">
              אנחנו מבינים את האתגרים שלכם
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Users,
                title: "יש לנו רב אהוב, אבל חסרה קהילה סביבו",
                description: "אנחנו מחוברים להשראה, אבל מרגישים בודדים בדרך",
                color: "from-amber-100 to-amber-50"
              },
              {
                icon: Globe,
                title: "מרגישים לבד רוחנית בעולם מחובר",
                description: "מסביבנו הכל מתקדם, אבל החיבור הרוחני נשאר משהו פרטי",
                color: "from-stone-100 to-stone-50"
              },
              {
                icon: BookOpen,
                title: "לומדים תורה אונליין – אבל בלי חיבור אמיתי",
                description: "שיעורים מצוינים, אבל איפה הקהילה? איפה החברים בדרך?",
                color: "from-green-100 to-green-50"
              }
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.2}>
                <Card className="h-full border-2 border-stone-200 hover:border-yellow-700/30 transition-all duration-300 hover:shadow-xl bg-white">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 border border-stone-200`}>
                      <item.icon className="w-8 h-8" style={{ color: '#B8860B' }} />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-stone-800 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.6}>
            <div className="text-center">
              <div className="inline-block jerusalem-stone px-8 py-4 rounded-full border-2 border-yellow-700/20">
                <p className="text-2xl font-semibold text-stone-800">
                  זו בדיוק הסיבה שהקהילה הזו נולדה 💫
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* What is the Community */}
      <section className="py-24 px-4 stone-texture">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-stone-800" style={{ fontFamily: "'David Libre', serif" }}>
              מה זו הקהילה?
            </h2>
            <p className="text-xl text-stone-500 text-center mb-16 max-w-2xl mx-auto">
              זו לא עוד קבוצת וואטסאפ – זו תנועה שלמה
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Star,
                title: "הרב",
                subtitle: "מקור ההשראה",
                description: "מוביל, מעמיק, מחבר את הכל"
              },
              {
                icon: Users,
                title: "קבוצות לוויין",
                subtitle: "חברותא של זוגות",
                description: "למידה משותפת וחיבור אמיתי"
              },
              {
                icon: MessageCircle,
                title: "מנחים",
                subtitle: "ליווי אישי",
                description: "מלווים אתכם בתהליך הצמיחה"
              },
              {
                icon: Globe,
                title: "פלטפורמה",
                subtitle: "כלים דיגיטליים",
                description: "תוכן, שיעורים, וכלים נגישים"
              }
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.15}>
                <Card className="h-full text-center border-2 border-stone-200 hover:border-yellow-700/30 transition-all duration-300 hover:shadow-xl bg-white hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 mx-auto rounded-full jerusalem-stone flex items-center justify-center mb-6 border-2 border-yellow-700/20">
                      <item.icon className="w-10 h-10" style={{ color: '#B8860B' }} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-stone-800">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold mb-3" style={{ color: '#B8860B' }}>
                      {item.subtitle}
                    </p>
                    <p className="text-stone-600">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.8}>
            <div className="text-center bg-white rounded-3xl p-12 border-2 border-yellow-700/20 kotel-shadow">
              <p className="text-2xl md:text-3xl font-semibold text-stone-800 leading-relaxed">
                יחד אנחנו בונים <span style={{ color: '#B8860B' }}>"בית מדרש עולמי"</span>
                <br />
                שבו התורה פוגשת את החיים, בכל תחום
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-stone-800" style={{ fontFamily: "'David Libre', serif" }}>
              מה מקבלים כחברי קהילה?
            </h2>
            <p className="text-xl text-stone-500 text-center mb-16 max-w-2xl mx-auto">
              ערך מוחשי בכל שבוע
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: "שיעור שבועי עם הרב",
                description: "פרשת השבוע בחיבור לחיים המעשיים"
              },
              {
                icon: Users,
                title: "קבוצת לוויין עם מנחה",
                description: "חברותא אישית עם זוגות בדומה לכם"
              },
              {
                icon: Heart,
                title: "חוברת שבועית מעוצבת",
                description: "תוכן מסודר ויפהפה ללימוד ולחזרה"
              },
              {
                icon: Globe,
                title: "אתר חברים סגור",
                description: "מרחב דיגיטלי לשיתוף ולחיבור"
              },
              {
                icon: Video,
                title: "גישה להקלטות",
                description: "כל השיעורים בארכיון נגיש"
              },
              {
                icon: Calendar,
                title: "מפגשים וכנסים",
                description: "אירועים שנתיים שמחברים את הקהילה"
              }
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <Card className="h-full border-2 border-stone-200 hover:border-yellow-700/30 transition-all duration-300 hover:shadow-xl bg-white group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl jerusalem-stone flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 border border-yellow-700/20">
                        <item.icon className="w-7 h-7" style={{ color: '#B8860B' }} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-3 text-stone-800">
                          {item.title}
                        </h3>
                        <p className="text-stone-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.8}>
            <div className="text-center mt-16">
              <p className="text-2xl font-semibold text-stone-700">
                הקהילה שלנו הופכת <span style={{ color: '#B8860B' }}>השראה למעשה</span> –
                <br />
                בכל שבוע, בכל תחום, בכל מקום בעולם 🌍
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 stone-texture">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-stone-800" style={{ fontFamily: "'David Libre', serif" }}>
              הם כבר איתנו בדרך
            </h2>
            <p className="text-xl text-stone-500 text-center mb-16 max-w-2xl mx-auto">
              סיפורים אמיתיים של זוגות מהקהילה
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "דוד ורחל כהן",
                location: "תל אביב",
                quote: "השיעור של הרב שינה לנו את השיח הזוגי. פתאום יש לנו שפה משותפת ועומק אמיתי.",
                rating: 5
              },
              {
                name: "יוסי ושרה לוי",
                location: "ניו יורק",
                quote: "סוף סוף קהילה שמדברת אלינו באמת. מרגישים שייכים למשהו גדול יותר.",
                rating: 5
              },
              {
                name: "אברהם ושירה גולד",
                location: "לונדון",
                quote: "הקבוצה שלנו הפכה למשפחה. כל שבוע מחכים למפגש הבא.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <AnimatedSection key={index} delay={index * 0.2}>
                <Card className="h-full border-2 border-stone-200 hover:border-yellow-700/30 transition-all duration-300 hover:shadow-xl bg-white">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#B8860B' }} />
                      ))}
                    </div>
                    <p className="text-lg text-stone-700 mb-6 leading-relaxed italic">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full jerusalem-stone flex items-center justify-center border-2 border-yellow-700/20">
                        <Heart className="w-6 h-6" style={{ color: '#B8860B' }} />
                      </div>
                      <div>
                        <p className="font-bold text-stone-800">{testimonial.name}</p>
                        <p className="text-sm text-stone-500">{testimonial.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-stone-800" style={{ fontFamily: "'David Libre', serif" }}>
              מודל החברות
            </h2>
            <p className="text-xl text-stone-500 text-center mb-16">
              שקיפות וביטחון כלכלי
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <Card className="border-4 border-yellow-700/30 kotel-shadow bg-white">
              <CardContent className="p-12">
                <div className="text-center mb-8">
                  <Badge className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 text-lg mb-4 border-none">
                    <Gift className="w-4 h-4 ml-2 inline" />
                    מבצע השקה מיוחד!
                  </Badge>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-10">
                  <div className="text-center p-6 bg-stone-50 rounded-2xl border-2 border-stone-200">
                    <div className="mb-3" style={{ color: '#B8860B' }}>
                      <Heart className="w-10 h-10 mx-auto" />
                    </div>
                    <p className="text-3xl font-bold text-stone-800 mb-2">100 ₪</p>
                    <p className="text-stone-600">לזוג בחודש</p>
                  </div>

                  <div className="text-center p-6 bg-stone-50 rounded-2xl border-2 border-stone-200">
                    <div className="mb-3" style={{ color: '#6B8E23' }}>
                      <Shield className="w-10 h-10 mx-auto" />
                    </div>
                    <p className="text-xl font-bold text-stone-800 mb-2">ללא התחייבות</p>
                    <p className="text-stone-600">אפשר לבטל בכל רגע</p>
                  </div>

                  <div className="text-center p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl border-2 border-red-300">
                    <div className="text-red-600 mb-3">
                      <Gift className="w-10 h-10 mx-auto" />
                    </div>
                    <p className="text-3xl font-bold text-red-600 mb-2">50 ₪</p>
                    <p className="text-stone-700 font-semibold">חודש ראשון בלבד!</p>
                  </div>
                </div>

                <div className="text-center">
                  <Button
                    onClick={scrollToForm}
                    size="lg"
                    className="gold-accent hover:opacity-90 text-white px-16 py-8 text-2xl rounded-full kotel-shadow transition-all duration-300 transform hover:scale-105 border-none"
                  >
                    הצטרפו עכשיו לקהילה
                    <CheckCircle className="w-7 h-7 mr-4 fill-current" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 stone-texture">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-stone-800" style={{ fontFamily: "'David Libre', serif" }}>
              איך זה עובד?
            </h2>
            <p className="text-xl text-stone-500 text-center mb-16 max-w-2xl mx-auto">
              4 שלבים פשוטים להצטרפות
            </p>
          </AnimatedSection>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 -z-10" style={{ background: 'linear-gradient(to left, #C9A961 0%, #6B8E23 50%, #C9A961 100%)' }} />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: 1,
                  title: "ממלאים טופס הצטרפות",
                  description: "טופס קצר עם פרטים בסיסיים",
                  icon: Heart
                },
                {
                  step: 2,
                  title: "בוחרים קבוצת לוויין",
                  description: "לפי נושא או שלב חיים",
                  icon: Users
                },
                {
                  step: 3,
                  title: "מקבלים לינק לשיעור",
                  description: "שיעור שבועי עם הרב",
                  icon: Video
                },
                {
                  step: 4,
                  title: "מצטרפים למעגל",
                  description: "זוגות מכל העולם",
                  icon: Globe
                }
              ].map((item, index) => (
                <AnimatedSection key={index} delay={index * 0.15}>
                  <div className="relative">
                    <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full gold-accent flex items-center justify-center text-white font-bold text-xl kotel-shadow z-10">
                      {item.step}
                    </div>
                    <Card className="h-full border-2 border-stone-200 hover:border-yellow-700/30 transition-all duration-300 hover:shadow-xl pt-8 bg-white">
                      <CardContent className="p-8 text-center">
                        <div className="w-20 h-20 mx-auto rounded-full jerusalem-stone flex items-center justify-center mb-6 border-2 border-yellow-700/20">
                          <item.icon className="w-10 h-10" style={{ color: '#B8860B' }} />
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-stone-800">
                          {item.title}
                        </h3>
                        <p className="text-stone-600 leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="join-form" className="py-32 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="mb-12">
              <Badge className="gold-accent text-white px-6 py-2 text-lg mb-6 kotel-shadow border-none">
                <Sparkles className="w-5 h-5 ml-2 inline" />
                הצטרפו אלינו היום
              </Badge>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-stone-800" style={{ fontFamily: "'David Libre', serif" }}>
              אם אתם רוצים לגדול יחד –
              <br />
              <span style={{ 
                background: 'linear-gradient(135deg, #B8860B 0%, #C9A961 50%, #6B8E23 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                לא רק בזוגיות, אלא בשליחות
              </span>
            </h2>

            <p className="text-2xl text-stone-600 mb-12 leading-relaxed">
              מקומכם איתנו 💫
            </p>

            <Card className="border-4 border-yellow-700/30 kotel-shadow bg-white p-12 mb-8">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="שם מלא (בן הזוג)"
                    className="px-6 py-4 border-2 border-stone-200 rounded-xl focus:border-yellow-700 focus:outline-none text-lg bg-stone-50"
                  />
                  <input
                    type="text"
                    placeholder="שם מלא (בת הזוג)"
                    className="px-6 py-4 border-2 border-stone-200 rounded-xl focus:border-yellow-700 focus:outline-none text-lg bg-stone-50"
                  />
                </div>
                <input
                  type="email"
                  placeholder="אימייל"
                  className="w-full px-6 py-4 border-2 border-stone-200 rounded-xl focus:border-yellow-700 focus:outline-none text-lg bg-stone-50"
                />
                <input
                  type="tel"
                  placeholder="טלפון"
                  className="w-full px-6 py-4 border-2 border-stone-200 rounded-xl focus:border-yellow-700 focus:outline-none text-lg bg-stone-50"
                />
                <select
                  className="w-full px-6 py-4 border-2 border-stone-200 rounded-xl focus:border-yellow-700 focus:outline-none text-lg text-stone-700 bg-stone-50"
                >
                  <option>בחרו קבוצת לוויין</option>
                  <option>זוגות צעירים (עד 5 שנות נישואין)</option>
                  <option>זוגות מנוסים (5-15 שנות נישואין)</option>
                  <option>זוגות ותיקים (15+ שנות נישואין)</option>
                  <option>זוגות עם ילדים קטנים</option>
                  <option>זוגות עם בני נוער</option>
                </select>
                
                <Button
                  size="lg"
                  className="w-full gold-accent hover:opacity-90 text-white px-12 py-8 text-2xl rounded-xl kotel-shadow transition-all duration-300 transform hover:scale-105 border-none"
                >
                  בואו להיות חלק מהקהילה
                  <Heart className="w-7 h-7 mr-4 fill-current" />
                </Button>
              </div>
            </Card>

            <p className="text-stone-500 text-lg">
              מצטרפים אלינו היום? תקבלו את החודש הראשון ב-50 ₪ בלבד! 🎁
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-white" style={{ background: 'linear-gradient(135deg, #6B5B3F 0%, #5A4A33 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 gold-accent rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white fill-current" />
              </div>
              <h3 className="text-2xl font-bold" style={{ fontFamily: "'David Libre', serif" }}>קהילת זוגות עולמית</h3>
            </div>
            <p className="text-stone-300 text-lg">
              בונים ביחד בית מדרש עולמי – שבו התורה פוגשת את החיים
            </p>
          </div>
          
          <div className="border-t border-stone-600 pt-8 mt-8">
            <p className="text-stone-400">
              © 2024 כל הזכויות שמורות | נבנה באהבה עבור קהילה מיוחדת 💛
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}