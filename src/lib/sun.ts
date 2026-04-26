// NOAA Solar Calculation formulas
// Based on: https://gml.noaa.gov/grad/solcalc/solareqns.PDF

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function calcJulianDate(date: Date): number {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  const A = Math.floor((14 - m) / 12);
  const Y = y + 4800 - A;
  const M = m + 12 * A - 3;
  return d + Math.floor((153 * M + 2) / 5) + 365 * Y + Math.floor(Y / 4) - Math.floor(Y / 100) + Math.floor(Y / 400) - 32045;
}

function calcGeomMeanLongSun(t: number): number {
  let L0 = 280.46646 + t * (36000.76983 + t * 0.0003032);
  L0 = L0 % 360;
  if (L0 < 0) L0 += 360;
  return L0;
}

function calcGeomMeanAnomalySun(t: number): number {
  return 357.52911 + t * (35999.05029 - 0.0001537 * t);
}

function calcEccentricityEarthOrbit(t: number): number {
  return 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
}

function calcSunEqOfCenter(t: number): number {
  const m = calcGeomMeanAnomalySun(t);
  const mRad = toRad(m);
  const sinm = Math.sin(mRad);
  const sin2m = Math.sin(2 * mRad);
  const sin3m = Math.sin(3 * mRad);
  return sinm * (1.9146 - t * (0.004817 + 0.000014 * t)) + sin2m * (0.019993 - 0.000101 * t) + sin3m * 0.00029;
}

function calcSunTrueLong(t: number): number {
  return calcGeomMeanLongSun(t) + calcSunEqOfCenter(t);
}

function calcSunApparentLong(t: number): number {
  const o = calcSunTrueLong(t);
  const omega = 125.04 - 1934.136 * t;
  return o - 0.00569 - 0.00478 * Math.sin(toRad(omega));
}

function calcMeanObliquityOfEcliptic(t: number): number {
  const seconds = 21.448 - t * (46.8150 + t * (0.00059 - t * 0.001813));
  return 23.0 + (26.0 + seconds / 60.0) / 60.0;
}

function calcObliquityCorrection(t: number): number {
  const e0 = calcMeanObliquityOfEcliptic(t);
  const omega = 125.04 - 1934.136 * t;
  return e0 + 0.00256 * Math.cos(toRad(omega));
}

function calcSunDeclination(t: number): number {
  const e = calcObliquityCorrection(t);
  const lambda = calcSunApparentLong(t);
  const sinDec = Math.sin(toRad(e)) * Math.sin(toRad(lambda));
  return toDeg(Math.asin(sinDec));
}

function calcEquationOfTime(t: number): number {
  const epsilon = calcObliquityCorrection(t);
  const l0 = calcGeomMeanLongSun(t);
  const e = calcEccentricityEarthOrbit(t);
  const m = calcGeomMeanAnomalySun(t);

  let y = Math.tan(toRad(epsilon / 2.0));
  y *= y;

  const sin2l0 = Math.sin(2.0 * toRad(l0));
  const sinm = Math.sin(toRad(m));
  const cos2l0 = Math.cos(2.0 * toRad(l0));
  const sin4l0 = Math.sin(4.0 * toRad(l0));
  const sin2m = Math.sin(2.0 * toRad(m));

  const Etime =
    y * sin2l0 -
    2.0 * e * sinm +
    4.0 * e * y * sinm * cos2l0 -
    0.5 * y * y * sin4l0 -
    1.25 * e * e * sin2m;

  return toDeg(Etime) * 4.0; // in minutes
}

function calcHourAngleSunrise(lat: number, solarDec: number): number {
  const latRad = toRad(lat);
  const sdRad = toRad(solarDec);
  // 0.833 degrees = standard refraction + solar disc
  const haArg = Math.cos(toRad(90.833)) / (Math.cos(latRad) * Math.cos(sdRad)) - Math.tan(latRad) * Math.tan(sdRad);
  if (haArg > 1) return NaN; // polar night
  if (haArg < -1) return NaN; // midnight sun
  return toDeg(Math.acos(haArg));
}

export function getSunTimes(date: Date, lat: number, lon: number): { sunrise: Date; sunset: Date } {
  const JD = calcJulianDate(date);
  const t = (JD - 2451545.0) / 36525.0;

  const eqTime = calcEquationOfTime(t);
  const solarDec = calcSunDeclination(t);
  const hourAngle = calcHourAngleSunrise(lat, solarDec);

  if (isNaN(hourAngle)) {
    // Polar edge case: use noon ± 6h as approximation
    const noonUTC = new Date(date);
    noonUTC.setUTCHours(12, 0, 0, 0);
    const sunriseUTC = new Date(noonUTC.getTime() - 6 * 60 * 60 * 1000);
    const sunsetUTC = new Date(noonUTC.getTime() + 6 * 60 * 60 * 1000);
    return { sunrise: sunriseUTC, sunset: sunsetUTC };
  }

  // Solar noon in minutes from midnight UTC
  const solarNoonMinutes = 720 - 4 * lon - eqTime;
  const sunriseMinutes = solarNoonMinutes - hourAngle * 4;
  const sunsetMinutes = solarNoonMinutes + hourAngle * 4;

  const dayStart = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  );

  const sunrise = new Date(dayStart.getTime() + sunriseMinutes * 60000);
  const sunset = new Date(dayStart.getTime() + sunsetMinutes * 60000);

  return { sunrise, sunset };
}
