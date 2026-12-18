import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, UserPlus, Phone, Mail, User } from "lucide-react";
import { Guardian } from "@/types/emergency";
import { isValidInternationalPhone } from "@/lib/phone";

interface AddGuardianModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (guardian: Omit<Guardian, "id">) => void;
}

export const AddGuardianModal = ({ isOpen, onClose, onAdd }: AddGuardianModalProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [relationship, setRelationship] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return setError("Name is required");
    if (!isValidInternationalPhone(phone)) {
      return setError("Enter a valid phone number (7–15 digits with country code)");
    }

    onAdd({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      relationship: relationship || "Guardian",
      isActive: true,
    });

    setName("");
    setPhone("");
    setEmail("");
    setRelationship("");
    setError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 z-50 bg-background rounded-t-3xl p-6 shadow-xl max-h-[80%] overflow-y-auto"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <UserPlus className="text-primary" size={20} />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Add New Guardian
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
              >
                <X size={18} className="text-muted-foreground" />
              </button>
            </div>
            
            {/* Form */}
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Name *</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Guardian's name"
                    className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
              
              {/* Phone */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Phone Number *</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 234 5678"
                    className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
              
              {/* Email */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Email (Optional)</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guardian@email.com"
                    className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
              
              {/* Relationship */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Relationship</label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full px-4 py-3 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
                >
                  <option value="">Select relationship</option>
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
            
            {/* Action buttons */}
            <div className="flex gap-3 mt-6">
              <motion.button
                className="flex-1 py-3 bg-muted rounded-xl text-muted-foreground font-medium"
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
              >
                Cancel
              </motion.button>
              <motion.button
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={!name || !phone}
              >
                Add Guardian
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
