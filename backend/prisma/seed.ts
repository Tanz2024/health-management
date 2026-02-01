import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const patient = await prisma.user.upsert({
    where: { email: "patient@myhealth.com" },
    update: {
      passwordHash
    },
    create: {
      name: "Aisha Rahman",
      email: "patient@myhealth.com",
      phone: "01700000001",
      role: "PATIENT",
      passwordHash
    }
  });

  const doctorUser = await prisma.user.upsert({
    where: { email: "doctor@myhealth.com" },
    update: {
      passwordHash
    },
    create: {
      name: "Dr. Farhana Rahman",
      email: "doctor@myhealth.com",
      phone: "01700000002",
      role: "DOCTOR",
      passwordHash
    }
  });

  await prisma.user.upsert({
    where: { email: "admin@myhealth.com" },
    update: {
      passwordHash
    },
    create: {
      name: "Admin User",
      email: "admin@myhealth.com",
      phone: "01700000003",
      role: "ADMIN",
      passwordHash
    }
  });

  const doctorProfile = await prisma.doctorProfile.upsert({
    where: { userId: doctorUser.id },
    update: {},
    create: {
      userId: doctorUser.id,
      bmdcNumber: "A-12045",
      specialty: "Cardiology",
      qualifications: "MBBS, FCPS (Cardiology)",
      bio: "Specialist in cardiovascular care.",
      fee: 1500,
      verified: true,
      telemedicine: true,
      avgWaitMinutes: 15
    }
  });

  const clinic = await prisma.clinic.upsert({
    where: { name: "Labaid Hospital" },
    update: {},
    create: {
      name: "Labaid Hospital",
      address: "House 1, Road 4, Dhanmondi",
      area: "Dhanmondi",
      city: "Dhaka",
      phone: "09678-111-222",
      verified: true
    }
  });

  await prisma.chamber.upsert({
    where: { id: `${doctorProfile.id}-${clinic.id}` },
    update: {},
    create: {
      id: `${doctorProfile.id}-${clinic.id}`,
      doctorId: doctorProfile.id,
      clinicId: clinic.id,
      visitingDays: "Sun-Thu",
      visitingHours: "5:00 PM - 9:00 PM"
    }
  });

  const existingAppointment = await prisma.appointment.findFirst({
    where: {
      patientId: patient.id,
      doctorId: doctorProfile.id
    }
  });

  if (!existingAppointment) {
    await prisma.appointment.create({
      data: {
        patientId: patient.id,
        doctorId: doctorProfile.id,
        chamberId: `${doctorProfile.id}-${clinic.id}`,
        type: "IN_PERSON",
        date: new Date(Date.now() + 86400000)
      }
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
