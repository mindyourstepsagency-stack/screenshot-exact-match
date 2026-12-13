import {describe,it,expect} from 'vitest';
import {filterProducts} from '../lib/catalog';
describe('Example catalogue',()=>{
 it('only shows the selected category',()=>{expect(filterProducts('badmode').map(p=>p.id)).toEqual(['summer-essentials']);});
 it('searches names and colors without case sensitivity',()=>{expect(filterProducts('nieuw','IVOOR').map(p=>p.id)).toEqual(['ivory-lace','slow-mornings']);});
 it('filters by type',()=>{expect(filterProducts('lingerie','','Sets').map(p=>p.id)).toEqual(['ivory-lace']);});
 it('sorts names alphabetically',()=>{expect(filterProducts('nieuw','','','naam').map(p=>p.name)).toEqual(['Champagne moments','Ivory lace set','Slow mornings','Summer essentials']);});
});
