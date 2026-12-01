import { getDB, saveDB } from '../utils/storage.js';

export const getAvailabilityConfig = (req, res) => {
  const db = getDB();
  return res.json({
    success: true,
    config: db.clinicConfig
  });
};

export const updateAvailabilityConfig = (req, res) => {
  const {
    workingDays,
    openingTime,
    closingTime,
    slotDurationMinutes,
    lunchBreak,
    consultationFee,
    blockedDates
  } = req.body;

  const db = getDB();

  if (workingDays) db.clinicConfig.workingDays = workingDays;
  if (openingTime) db.clinicConfig.openingTime = openingTime;
  if (closingTime) db.clinicConfig.closingTime = closingTime;
  if (slotDurationMinutes) db.clinicConfig.slotDurationMinutes = Number(slotDurationMinutes);
  if (lunchBreak) db.clinicConfig.lunchBreak = lunchBreak;
  if (consultationFee) db.clinicConfig.consultationFee = Number(consultationFee);
  if (blockedDates) db.clinicConfig.blockedDates = blockedDates;

  saveDB(db);

  return res.json({
    success: true,
    message: "Clinic availability configuration updated successfully.",
    config: db.clinicConfig
  });
};
