import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Edit3, Phone, Mail, User } from "lucide-react";
import { Guardian } from "@/types/emergency";
import { isValidInternationalPhone } from "@/lib/phone";

interface EditGuardianModalProps {
  isOpen: boolean;
  guardian: Guardian | null;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Guardian>) => void;
}

export const EditGuardianModal = ({ isOpen, guardian, onClose, onSave }: EditGuardianModalProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [relationship, setRelationship] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (guardian) {
      setName(guardian.name);
      setPhone(guardian.phone);
      setEmail(guardian.email || "");
      setRelationship(guardian.relationship);
      setError("");
    }
  }, [guardian]);

  const handleSave = () => {
    if (!name.trim()) return setError("Name is required");
    if (!isValidInternationalPhone(phone)) {
      return setError("Enter a valid phone number (7–15 digits with country code)");
    }
    if (!guardian) return;
    onSave(guardian.id, {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      relationship: relationship || "Guardian",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && guardian && (
        <>
          <motion.div
            className="absolute inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="absolute bottom-0 left-0 right-0 z-50 bg-background rounded-t-3xl p-6 shadow-xl max-h-[80%] overflow-y-auto"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Edit3 className="text-primary" size={20} />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">Edit Guardian</h3>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <X size={18} className="text-muted-foreground" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Name *</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Phone Number *</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Email (Optional)</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Relationship</label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full px-4 py-3 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
                >
                  <option value="Parent">Parent</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Friend">Friend</option>
                  <option value="Colleague">Colleague</option>
                  <option value="Guardian">Other Guardian</option>
                </select>
              </div>

              {error && <p className="text-xs text-destructive">{error}</p>}
            </div>

            <div className="flex gap-3 mt-6">
              <motion.button
                className="flex-1 py-3 bg-muted rounded-xl text-muted-foreground font-medium"
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
              >
                Cancel
              </motion.button>
              <motion.button
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
              >
                Save Changes
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
