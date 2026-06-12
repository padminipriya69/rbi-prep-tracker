export const convertGBPToINR =
  async (pounds) => {

    const rate = 116;

    return Math.round(
      pounds * rate
    );
};