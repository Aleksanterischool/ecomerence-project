import { expect } from 'chai';
import isEmpty from '../src/isEmpty.js';

describe('isEmpty.js tests', function() {

    it('should return true', function () {
        expect(isEmpty(null)).to.equal(true);
    });

    it('should return true', function () {
        expect(isEmpty(1)).to.equal(true);
    });

    it('should return true', function () {
        expect(isEmpty([])).to.equal(true);
    });

    it('should return false', function () {
        expect(isEmpty([1,2])).to.equal(false);
    });

});