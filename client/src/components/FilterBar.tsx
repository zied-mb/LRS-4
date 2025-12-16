import { type Category, categoryLabels, allCategories } from "@shared/schema";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface FilterBarProps {
  activeCategory: Category | "all";
  onCategoryChange: (category: Category | "all") => void;
}

export function FilterBar({ activeCategory, onCategoryChange }: FilterBarProps) {
  const { t, tCategoryLabel } = useLanguage();
  const categoriesWithAll: (Category | "all")[] = ["all", ...allCategories];

  const [isMobile, setIsMobile] = useState(false);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleShowMore = () => setShowMore(prev => !prev);

  const initialCategories = isMobile ? categoriesWithAll.slice(0, 4) : categoriesWithAll;
  const extraCategories = isMobile ? categoriesWithAll.slice(4) : [];

  return (
    <div className="relative w-full">
      {/* Note: 'scrollbar-hide' ou des classes personnalisées peuvent être ajoutées ici.
          Si vous voulez garder le style spécifique de la scrollbar, on utilise du CSS standard via className 
      */}
      <nav className="pr-4 space-y-2 max-h-[70vh] overflow-y-auto overflow-x-hidden custom-scrollbar-css">
        <AnimatePresence initial={false}>
          {initialCategories.map((category, index) => {
            const isActive = activeCategory === category;
            return (
              <motion.button
                key={category}
                onClick={() => {
                  onCategoryChange(category);
                  if (isMobile) {
                    const productsSection = document.getElementById("products-section");
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className={cn(
                  "relative w-full px-6 py-4 rounded-2xl text-left text-base font-medium transition-all duration-500 ease-out group overflow-hidden"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  className={cn(
                    "absolute inset-0 rounded-2xl transition-all duration-500",
                    isActive
                      ? "bg-gradient-to-r from-blue-100/80 to-indigo-100/60 shadow-xl shadow-blue-300/40"
                      : "bg-white/0 group-hover:bg-blue-50/60 group-hover:shadow-lg group-hover:shadow-blue-200/30"
                  )}
                />
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-full shadow-lg"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <div className="relative z-10 flex items-center gap-4">
                  <div
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all duration-500 shadow-md",
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 scale-110"
                        : "bg-blue-300/50 group-hover:bg-blue-500/80 group-hover:scale-110"
                    )}
                  />
                  <span
                    className={cn(
                      "transition-colors duration-500",
                      isActive
                        ? "text-blue-900 font-semibold"
                        : "text-blue-700/70 group-hover:text-blue-900 font-medium"
                    )}
                  >
                    {category === "all"
                      ? t("products.filter.all")
                      : tCategoryLabel(category, categoryLabels[category])}
                  </span>
                </div>
              </motion.button>
            );
          })}

          {showMore && extraCategories.map((category, index) => {
            const isActive = activeCategory === category;
            return (
              <motion.button
                key={category}
                onClick={() => {
                  onCategoryChange(category);
                  if (isMobile) {
                    const productsSection = document.getElementById("products-section");
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className={cn(
                  "relative w-full px-6 py-4 rounded-2xl text-left text-base font-medium transition-all duration-500 ease-out group overflow-hidden"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  className={cn(
                    "absolute inset-0 rounded-2xl transition-all duration-500",
                    isActive
                      ? "bg-gradient-to-r from-blue-100/80 to-indigo-100/60 shadow-xl shadow-blue-300/40"
                      : "bg-white/0 group-hover:bg-blue-50/60 group-hover:shadow-lg group-hover:shadow-blue-200/30"
                  )}
                />
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-full shadow-lg"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <div className="relative z-10 flex items-center gap-4">
                  <div
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all duration-500 shadow-md",
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 scale-110"
                        : "bg-blue-300/50 group-hover:bg-blue-500/80 group-hover:scale-110"
                    )}
                  />
                  <span
                    className={cn(
                      "transition-colors duration-500",
                      isActive
                        ? "text-blue-900 font-semibold"
                        : "text-blue-700/70 group-hover:text-blue-900 font-medium"
                    )}
                  >
                    {category === "all"
                      ? t("products.filter.all")
                      : tCategoryLabel(category as Category, categoryLabels[category as Category])}
                  </span>                </div>
              </motion.button>
            );
          })}

          {isMobile && extraCategories.length > 0 && (
            <motion.button
              key="toggle-button"
              className="relative w-full px-6 py-3 mt-2 rounded-2xl bg-blue-100 text-blue-900 font-semibold hover:bg-blue-200 transition-colors"
              onClick={toggleShowMore}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {showMore ? "Show Less" : "Show More"}
            </motion.button>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}