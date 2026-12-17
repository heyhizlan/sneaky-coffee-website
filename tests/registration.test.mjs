import {test} from 'node:test'
import assert from 'node:assert/strict'
import {registration,sources,countries} from '../public/registration.mjs'
test('Mobile numbers retain the selected dial code exactly once',()=>{
 assert.deepEqual(countries.map(c=>c[1]),['Malaysia','Singapore','Indonesia'])
 assert.ok(new Set(sources).size>=8)
 for(const [country,mobile,expected] of [['MY','012-345 6789','+60123456789'],['MY','+60 11 1234 5678','+601112345678'],['SG','8123 4567','+6581234567'],['ID','0812 3456 7890','+6281234567890']]){
  const result=registration({country,mobile,source:'Instagram'})
  assert.equal(result.phone_e164,expected)
  assert.equal(result.heard_about_us,'Instagram')
  assert.equal(result.phone_country,country)
  assert.ok(expected.startsWith(result.phone_code))
 }
})
test('Reject unknown referrals, invalid numbers and mismatched dial codes',()=>{
 for(const [country,mobile,source='Other'] of [['US','9999999999'],['SG','+60123456789'],['MY','123'],['MY','0123456789',''],['ID','812abcd789'],['SG','81234567','fake']])
  assert.throws(()=>registration({country,mobile,source}))
})
import {contactFields} from '../public/registration.mjs'
test('Empty and saved profiles both have editable registration fields',()=>{
 const blank=contactFields()
 assert.match(blank,/name="mobile" value=""/)
 assert.match(blank,/How did you hear about us/)
 const saved=contactFields(registration({country:'SG',mobile:'81234567',source:'Shopee'}))
 assert.match(saved,/value="SG" selected/)
 assert.match(saved,/value="81234567"/)
 assert.match(saved,/selected>Shopee/)
 assert.doesNotMatch(contactFields({phone_e164:'+60" onfocus="bad'}),/onfocus/)
})
