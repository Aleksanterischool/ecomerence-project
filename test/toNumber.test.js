import { expect } from 'chai';
import toNumber from '../src/toNumber.js';

describe('toNumber.js tests', function() {

    it('should return 3', function () {
        expect(toNumber('3')).to.equal(3);
    });

    it('should return 3.3', function () {
        expect(toNumber('3.3')).to.equal(3.3);
    });
    it('should throw', function () {
        expect(toNumber('threwwpointthree')).to.throw;
    });

});