import { expect } from 'chai';
import get from '../src/get.js';

describe('get.js tests', function() {

    const object = { 'a': [{ 'b': { 'c': 5 } }] }

    it('should return 5', function () {
        expect(get(object, 'a[0].b.c')).to.equal(5);
    });

    it('should return ', function () {
        expect(get(object, 'a[0]')).to.equal({ 'b': { 'c': 5 } });
    });

    it('should return default', function () {
        expect(get(object, 'a.b.c', 'default')).to.equal('default');
    });

});
