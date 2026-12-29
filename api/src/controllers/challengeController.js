import { prisma } from "../config/prisma.js";

export async function listChallenges(req, res, next) {
  try {
    const { track, difficulty, search } = req.query;
    const items = await prisma.challenge.findMany({
      where: {
        ...(track ? { track: String(track).toUpperCase() } : {}),
        ...(difficulty ? { difficulty: String(difficulty).toUpperCase() } : {}),
        ...(search ? { title: { contains: String(search), mode: "insensitive" } } : {})
      },
      select: { id: true, slug: true, title: true, track: true, difficulty: true, prompt: true, createdAt: true },
      orderBy: { createdAt: "asc" }
    });
    res.json({ success: true, challenges: items });
  } catch (error) { next(error); }
}

export async function getChallenge(req, res, next) {
  try {
    const item = await prisma.challenge.findUnique({
      where: { id: req.params.id },
      select: { id: true, slug: true, title: true, track: true, difficulty: true, prompt: true, setupScript: true, sampleText: true }
    });
    if (!item) return res.status(404).json({ success: false, message: "Challenge not found." });
    res.json({ success: true, challenge: item });
  } catch (error) { next(error); }
}
