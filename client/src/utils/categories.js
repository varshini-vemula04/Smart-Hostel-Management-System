// Shared complaint categories and their mapping
export const COMPLAINT_CATEGORIES = [
  { value: 'air_conditioning', label: 'Air Conditioning', speciality: 'Air Conditioning' },
  { value: 'carpentry', label: 'Carpentry', speciality: 'Carpentry' },
  { value: 'civil', label: 'Civil', speciality: 'Civil' },
  { value: 'electrical', label: 'Electrical', speciality: 'Electrical' },
  { value: 'fire_alarm', label: 'Fire Alarm & Fire Fittings', speciality: 'Fire Alarm & Fire Fittings' },
  { value: 'horticulture', label: 'Horticulture', speciality: 'Horticulture' },
  { value: 'housekeeping', label: 'Housekeeping', speciality: 'Housekeeping' },
  { value: 'mechanical', label: 'Mechanical', speciality: 'Mechanical' },
  { value: 'mess', label: 'Mess', speciality: null }, // No maintenance staff — Warden handles
  { value: 'security', label: 'Security', speciality: null }, // No maintenance staff — Warden handles
];

// Categories that require direct Warden/Admin action (no maintenance staff)
export const WARDEN_ONLY_CATEGORIES = ['mess', 'security'];

export const SPECIALITIES = COMPLAINT_CATEGORIES
  .filter(c => c.speciality !== null)
  .map(c => c.speciality);

export const getCategoryLabel = (value) => {
  const cat = COMPLAINT_CATEGORIES.find(c => c.value === value);
  return cat ? cat.label : value;
};

export const getCategorySpeciality = (value) => {
  const cat = COMPLAINT_CATEGORIES.find(c => c.value === value);
  return cat ? cat.speciality : null;
};

export const normalizeComplaintCategory = (value) => {
  const aliases = {
    electricity: 'electrical',
  };

  return aliases[value] || value;
};
