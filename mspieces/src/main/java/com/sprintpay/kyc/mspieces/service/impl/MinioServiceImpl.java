package com.sprintpay.kyc.mspieces.service.impl;

import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import io.minio.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.InputStream;

@Service
@RequiredArgsConstructor
public class MinioServiceImpl {

//    private final MinioClient minioClient;
//
//    public void upload(TypePiece type, String objectName, InputStream stream, long size, String contentType)
//            throws Exception {
//        String bucket = type.name().toLowerCase();
//        boolean exists = minioClient.bucketExists(BucketExistsArgs.builder().bucket(bucket).build());
//        if (!exists) {
//            minioClient.makeBucket(MakeBucketArgs.builder().bucket(bucket).build());
//        }
//        minioClient.putObject(PutObjectArgs.builder()
//                .bucket(bucket)
//                .object(objectName)
//                .stream(stream, size, -1)
//                .contentType(contentType)
//                .build());
//    }
//
//    public InputStream download(TypePiece type, String objectName) throws Exception {
//        return minioClient.getObject(GetObjectArgs.builder()
//                .bucket(type.name().toLowerCase())
//                .object(objectName)
//                .build());
//    }
}
