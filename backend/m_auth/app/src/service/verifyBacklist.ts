import { prisma } from "../prisma";

export default async function (token: string) {
  try {
    if (!token) return false;

    const loggedIn = await prisma.access.findFirst({
      where: {
        token,
        expire: { gt: new Date() },
        invalid: false,
      },
    });

    return loggedIn ? true : false;
  } catch (e) {
    return false;
  }
}
