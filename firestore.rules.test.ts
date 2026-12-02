import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rulesSource = fs.readFileSync('firestore.rules', 'utf8');

test('Dirty Dozen & Eight Pillars structural security assertions on firestore.rules', () => {
  // Pillar 4.1: Global default-deny safety net at top
  assert.match(rulesSource, /match \/\{document=\*\*\} \{\s*allow read, write: if false;/);

  // Pillar 3: Strict ID validation regex
  assert.match(rulesSource, /function isValidId\(id\)/);
  assert.match(rulesSource, /id\.matches\('\^\[a-zA-Z0-9_\\\\-\]\+\$'\)/);

  // Email spoofing defense: email_verified == true MUST be enforced
  assert.match(rulesSource, /request\.auth\.token\.email_verified == true/);

  // Bootstrapped owner email present and case-normalized
  assert.match(rulesSource, /252534162312@univ-constantine3\.dz/);

  // site_config: single 'main' doc get-only public read, list blocked, delete blocked, strict validation
  assert.match(rulesSource, /match \/site_config\/\{configId\}/);
  assert.match(rulesSource, /allow list: if false;/);
  assert.match(rulesSource, /allow delete: if false;/);
  assert.match(rulesSource, /isValidSiteConfig\(incoming\(\)\)/);
  assert.match(rulesSource, /incoming\(\)\.updatedAt == request\.time/);
  assert.match(rulesSource, /data\.updatedByUid == request\.auth\.uid/);

  // admins PII isolation: list restricted to isOwner() (0 DB reads inside allow list), self-delete blocked
  assert.match(rulesSource, /match \/admins\/\{adminId\}/);
  assert.match(rulesSource, /allow list: if isOwner\(\);/);
  assert.match(rulesSource, /adminId != emailToId\('252534162312@univ-constantine3\.dz'\)/);
  assert.match(rulesSource, /incoming\(\)\.email == existing\(\)\.email/);
  assert.match(rulesSource, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rulesSource, /incoming\(\)\.diff\(existing\(\)\)\.affectedKeys\(\)\.hasOnly\(\[\s*'displayName', 'role', 'active', 'updatedAt'\s*\]\)/);
});
