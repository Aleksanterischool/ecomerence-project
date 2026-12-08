import { expect } from 'chai';
import words from '../src/words.js';

describe('words.js tests', function() {

    it('should return apple, banana', function () {
        expect(words(('apple, banana'))).to.deep.equal(['apple' , 'banana']);
    });

    it('should throw', function () {
        expect(() => words(10)).to.throw();
    });

});
