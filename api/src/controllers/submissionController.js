import { z } from "zod";
import { prisma } from "../config/prisma.js";

const schema = z.object({
  submittedCode: z.string().min(1).max(20000),
  executionTimeMs: z.number().min(0).max(60000),
  isPassed: z.boolean()
});

// This endpoint records a client-reported result for the starter build.
// Production grading must execute against hidden tests in an isolated server-side runner.
export async function submit(req, res, next) {
  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ success: false, errors: parsed.error.flatten() });
    const challenge = await prisma.challenge.findUnique({ where: { id: req.params.id }, select: { id: true } });
    if (!challenge) return res.status(404).json({ success: false, message: "Challenge not found." });
    const submission = await prisma.submission.create({
      data: { userId: req.user.id, challengeId: challenge.id, ...parsed.data }
    });
    res.status(201).json({ success: true, submission });
  } catch (error) { next(error); }
}

export async function history(req, res, next) {
  try {
    const submissions = await prisma.submission.findMany({
      where: { userId: req.user.id },
      include: { challenge: { select: { title: true, track: true, difficulty: true } } },
      orderBy: { submittedAt: "desc" },
      take: 100
    });
    res.json({ success: true, submissions });
  } catch (error) { next(error); }
}
