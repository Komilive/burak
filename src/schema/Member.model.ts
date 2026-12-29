import mongoose, { Schema } from "mongoose";
import { memberStatus, MemberType } from "../libs/enums/member.enum";
import type { Member } from "../libs/types/member";
// Schema first & Code first

const memberSchema = new Schema({
    memberType: {
        type: String,
        enum: MemberType,
        default: MemberType.USER,
    },


    memberStatus: {
        type: String,
        enum: memberStatus,
        default: memberStatus.ACTIVE

    },

    memberNick: {
        type: String,
        index: { unique: true, sparse: true },
        required: true,
    },

    memberPhone: {
        type: String,
        index: { unique: true, sparse: true },
        required: true

    },

    memberPassword: {
        type: String,
        select: false,
        required: true
    },

    memberAddress: {
        type: String,
    },

    memberDesc: {
        type: String,
    },

    memberImage: {
        type: String,
    },

    memberPoints: {
        type: String,
        default: 0,
    },

},
    { timestamps: true }  // updateAt, createAt
);

export default mongoose.model<Member>("Member", memberSchema);