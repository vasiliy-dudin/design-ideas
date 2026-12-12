// Packs each skill folder into dist/<skill>.zip for upload to ChatGPT (Skills > Add > Upload from your computer).
// Needs Node.js 22.2 or later (zlib.crc32). No dependencies, so it runs the same on Windows, macOS and Linux.
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync, crc32 } from 'node:zlib';

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = join(REPO_ROOT, 'skills');
const DIST_DIR = join(REPO_ROOT, 'dist');

const LOCAL_HEADER_SIGNATURE = 0x04034b50;
const CENTRAL_HEADER_SIGNATURE = 0x02014b50;
const END_OF_CENTRAL_DIR_SIGNATURE = 0x06054b50;
const ZIP_VERSION = 20;
const UTF8_NAMES_FLAG = 0x0800;
const DEFLATE_METHOD = 8;
// 1980-01-01 00:00 in DOS format keeps archives byte-identical between builds.
const DOS_DATE_1980 = (0 << 9) | (1 << 5) | 1;
const DOS_TIME_MIDNIGHT = 0;

/** Lists all files under a folder, recursively. Returns absolute paths. */
function listFiles(folder) {
  return readdirSync(folder).flatMap((name) => {
    const fullPath = join(folder, name);
    return statSync(fullPath).isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

/** Compresses one file. Returns the data needed for both ZIP headers. */
function buildEntry(absolutePath, archiveName) {
  const content = readFileSync(absolutePath);
  return {
    name: Buffer.from(archiveName, 'utf8'),
    crc: crc32(content),
    size: content.length,
    compressed: deflateRawSync(content),
  };
}

/** Writes the fields shared by local and central headers, starting at the given offset. */
function writeCommonFields(header, offset, entry) {
  header.writeUInt16LE(UTF8_NAMES_FLAG, offset);
  header.writeUInt16LE(DEFLATE_METHOD, offset + 2);
  header.writeUInt16LE(DOS_TIME_MIDNIGHT, offset + 4);
  header.writeUInt16LE(DOS_DATE_1980, offset + 6);
  header.writeUInt32LE(entry.crc, offset + 8);
  header.writeUInt32LE(entry.compressed.length, offset + 12);
  header.writeUInt32LE(entry.size, offset + 16);
  header.writeUInt16LE(entry.name.length, offset + 20);
}

/** Returns the local file header followed by the file name and compressed data. */
function localRecord(entry) {
  const header = Buffer.alloc(30);
  header.writeUInt32LE(LOCAL_HEADER_SIGNATURE, 0);
  header.writeUInt16LE(ZIP_VERSION, 4);
  writeCommonFields(header, 6, entry);
  return Buffer.concat([header, entry.name, entry.compressed]);
}

/** Returns the central directory record for an entry stored at localOffset. */
function centralRecord(entry, localOffset) {
  const header = Buffer.alloc(46);
  header.writeUInt32LE(CENTRAL_HEADER_SIGNATURE, 0);
  header.writeUInt16LE(ZIP_VERSION, 4);
  header.writeUInt16LE(ZIP_VERSION, 6);
  writeCommonFields(header, 8, entry);
  header.writeUInt32LE(localOffset, 42);
  return Buffer.concat([header, entry.name]);
}

/** Returns the end-of-central-directory record. */
function endRecord(entryCount, centralSize, centralOffset) {
  const record = Buffer.alloc(22);
  record.writeUInt32LE(END_OF_CENTRAL_DIR_SIGNATURE, 0);
  record.writeUInt16LE(entryCount, 8);
  record.writeUInt16LE(entryCount, 10);
  record.writeUInt32LE(centralSize, 12);
  record.writeUInt32LE(centralOffset, 16);
  return record;
}

/** Builds a ZIP archive in memory. Returns the archive bytes. */
function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const entry of entries) {
    const local = localRecord(entry);
    centralParts.push(centralRecord(entry, offset));
    localParts.push(local);
    offset += local.length;
  }
  const central = Buffer.concat(centralParts);
  return Buffer.concat([...localParts, central, endRecord(entries.length, central.length, offset)]);
}

/** Packs one skill folder; files are stored under "<skill>/" inside the archive. Returns the ZIP path. */
function packSkill(skillName) {
  const skillDir = join(SKILLS_DIR, skillName);
  const files = listFiles(skillDir).sort();
  if (!files.some((file) => relative(skillDir, file) === 'SKILL.md')) {
    throw new Error(`packSkill: ${skillName} has no SKILL.md`);
  }
  const entries = files.map((file) =>
    buildEntry(file, `${skillName}/${relative(skillDir, file).split(sep).join('/')}`)
  );
  const zipPath = join(DIST_DIR, `${skillName}.zip`);
  writeFileSync(zipPath, buildZip(entries));
  return zipPath;
}

mkdirSync(DIST_DIR, { recursive: true });
const skillNames = readdirSync(SKILLS_DIR).filter((name) => statSync(join(SKILLS_DIR, name)).isDirectory());
for (const skillName of skillNames) {
  console.log(`Packed ${relative(REPO_ROOT, packSkill(skillName))}`);
}
