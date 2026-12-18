import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, User, Phone, Mail, Camera, Check, X } from "lucide-react";
import { useEmergency } from "@/context/EmergencyContext";

interface ProfileScreenProps {
  onBack: () => void;
}

export const ProfileScreen = ({ onBack }: ProfileScreenProps) => {
  const { user, updateUser } = useEmergency();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleSave = () => {
    updateUser({ name, phone, email });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setEmail(user?.email || "");
    setIsEditing(false);
  };

  return (
    <motion.div
      className="flex flex-col min-h-full bg-background"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
    >
      {/* Header */}
      <div className="px-6 pt-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <motion.button
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="text-foreground" size={20} />
            </motion.button>
            <h1 className="font-display text-xl font-bold text-foreground">Profile</h1>
          </div>
          
          {!isEditing ? (
            <motion.button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-medium"
              whileTap={{ scale: 0.95 }}
            >
              Edit
            </motion.button>
          ) : (
            <div className="flex gap-2">
              <motion.button
                onClick={handleCancel}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
                whileTap={{ scale: 0.95 }}
              >
                <X size={18} className="text-muted-foreground" />
              </motion.button>
              <motion.button
                onClick={handleSave}
                className="w-10 h-10 rounded-full bg-success flex items-center justify-center"
                whileTap={{ scale: 0.95 }}
              >
                <Check size={18} className="text-background" />
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* Avatar section */}
      <div className="flex flex-col items-center mb-8">
        <motion.div
          className="relative"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-4xl font-bold text-primary-foreground">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </span>
          </div>
          {isEditing && (
            <motion.button
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center shadow-lg"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Camera size={14} className="text-background" />
            </motion.button>
          )}
        </motion.div>
        <motion.p
          className="mt-3 text-lg font-semibold text-foreground"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {user?.name || "User"}
        </motion.p>
      </div>

      {/* Form fields */}
      <div className="px-6 space-y-4 flex-1">
        <motion.div
          className="glass-card p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <User size={18} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">Full Name</p>
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent text-foreground font-medium focus:outline-none border-b border-accent/50"
                />
              ) : (
                <p className="text-foreground font-medium">{user?.name || "Not set"}</p>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass-card p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
              <Phone size={18} className="text-success" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">Phone Number</p>
              {isEditing ? (
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent text-foreground font-medium focus:outline-none border-b border-accent/50"
                />
              ) : (
                <p className="text-foreground font-medium">{user?.phone || "Not set"}</p>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass-card p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
              <Mail size={18} className="text-accent" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">Email (Optional)</p>
              {isEditing ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Add email"
                  className="w-full bg-transparent text-foreground font-medium focus:outline-none border-b border-accent/50 placeholder:text-muted-foreground"
                />
              ) : (
                <p className="text-foreground font-medium">{user?.email || "Not set"}</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="h-8" />
    </motion.div>
  );
};
